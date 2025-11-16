import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import ProgressBar from "@/components/ProgressBar";
import StarGrid from "@/components/StarGrid";
import CompletedGoals from "@/components/CompletedGoals";
import AddStarButton from "@/components/AddStarButton";
import PinModal from "@/components/PinModal";
import GoalAchievedModal from "@/components/GoalAchievedModal";
import MemeViewerModal from "@/components/MemeViewerModal";
import TagsManagerModal from "@/components/TagsManagerModal";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import type { Star, Goal, InsertStar } from "@shared/schema";

const GOAL_SIZE = 20;

const starDesigns = ["sparkle", "cat", "rocket", "trophy", "rainbow"] as const;

const getRandomDesign = () => {
  return starDesigns[Math.floor(Math.random() * starDesigns.length)];
};

export default function Home() {
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [achievedModalOpen, setAchievedModalOpen] = useState(false);
  const [achievedGoalNumber, setAchievedGoalNumber] = useState(0);
  const [newStarId, setNewStarId] = useState<string | null>(null);
  const [pinError, setPinError] = useState<string | null>(null);
  const [selectedStar, setSelectedStar] = useState<Star | null>(null);
  const [memeViewerOpen, setMemeViewerOpen] = useState(false);
  const [canRefreshGif, setCanRefreshGif] = useState(false);
  const [lastUsedPin, setLastUsedPin] = useState<string | null>(null);
  const [pendingCelebration, setPendingCelebration] = useState<number | null>(null);
  const [tagsManagerOpen, setTagsManagerOpen] = useState(false);
  const [pinForSettings, setPinForSettings] = useState(false);

  const { data: allStars = [], isLoading: starsLoading } = useQuery<Star[]>({
    queryKey: ["/api/stars"],
  });

  const { data: completedGoals = [] } = useQuery<Goal[]>({
    queryKey: ["/api/goals"],
  });

  const addStarMutation = useMutation({
    mutationFn: async ({ data, parentKey }: { data: InsertStar; parentKey: string }) => {
      const res = await fetch("/api/stars", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Parent-Key": parentKey,
        },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: "Unknown error" }));
        throw new Error(errorData.error || `${res.status}: ${res.statusText}`);
      }

      return { star: await res.json() as Star, pin: parentKey };
    },
    onSuccess: ({ star: newStar, pin }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/stars"] });
      queryClient.invalidateQueries({ queryKey: ["/api/goals"] });
      
      setPinError(null);
      setNewStarId(newStar.id);
      setLastUsedPin(pin);
      setTimeout(() => setNewStarId(null), 2000);

      setSelectedStar(newStar);
      setCanRefreshGif(true);
      setMemeViewerOpen(true);

      const totalStars = allStars.length + 1;
      if (totalStars % GOAL_SIZE === 0) {
        setPendingCelebration(Math.floor(totalStars / GOAL_SIZE));
      }
    },
    onError: (error: Error) => {
      setPinError(error.message);
      setPinModalOpen(true);
    },
  });

  const totalStars = allStars.length;
  const currentGoalProgress = totalStars % GOAL_SIZE;
  const currentStars = allStars.slice(0, currentGoalProgress);

  const handleAddStar = (pin: string) => {
    addStarMutation.mutate({
      data: {
        designType: getRandomDesign(),
      },
      parentKey: pin,
    });
  };

  const handleSettingsPin = (pin: string) => {
    setLastUsedPin(pin);
    setPinError(null);
    setPinForSettings(false);
    setTagsManagerOpen(true);
  };

  const handlePinModalSubmit = (pin: string) => {
    if (pinForSettings) {
      handleSettingsPin(pin);
    } else {
      handleAddStar(pin);
    }
  };

  const handleStarClick = (star: Star) => {
    setSelectedStar(star);
    setCanRefreshGif(false);
    setMemeViewerOpen(true);
  };

  const handleMemeViewerClose = (open: boolean) => {
    setMemeViewerOpen(open);
    
    if (!open) {
      if (pendingCelebration !== null) {
        setAchievedGoalNumber(pendingCelebration);
        setAchievedModalOpen(true);
        setPendingCelebration(null);
      }
      setCanRefreshGif(false);
    }
  };

  const handleGifRefresh = (updatedStar: Star) => {
    setSelectedStar(updatedStar);
    queryClient.invalidateQueries({ queryKey: ["/api/stars"] });
  };

  const handleOpenSettings = () => {
    setPinForSettings(true);
    setPinModalOpen(true);
  };

  if (starsLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-4xl animate-spin">⭐</div>
          <p className="text-lg text-muted-foreground">Loading your stars...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        <header className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1" />
            <div className="flex-1 text-center">
              <h1 className="text-5xl md:text-7xl font-heading font-bold bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                Star Tracker
              </h1>
            </div>
            <div className="flex-1 flex justify-end">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleOpenSettings}
                data-testid="button-open-settings"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground font-medium text-center">
            Complete tasks and earn amazing meme stars!
          </p>
        </header>

        <div className="space-y-8">
          <ProgressBar current={currentGoalProgress} goal={GOAL_SIZE} />
          
          {currentStars.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-heading font-semibold text-foreground">
                Your Meme Stars
              </h3>
              <StarGrid stars={currentStars} newStarId={newStarId} onStarClick={handleStarClick} />
            </div>
          )}

          {currentStars.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                Start completing tasks to earn your first meme stars!
              </p>
            </div>
          )}
        </div>

        {completedGoals.length > 0 && (
          <div className="pt-8 border-t">
            <CompletedGoals goals={completedGoals} onStarClick={handleStarClick} />
          </div>
        )}
      </div>

      <AddStarButton onClick={() => setPinModalOpen(true)} />
      
      <PinModal
        open={pinModalOpen}
        onOpenChange={(open) => {
          setPinModalOpen(open);
          if (!open) setPinForSettings(false);
        }}
        onSuccess={handlePinModalSubmit}
        errorMessage={pinError}
      />

      <GoalAchievedModal
        open={achievedModalOpen}
        onOpenChange={setAchievedModalOpen}
        goalNumber={achievedGoalNumber}
      />

      <MemeViewerModal
        open={memeViewerOpen}
        onOpenChange={handleMemeViewerClose}
        memeUrl={selectedStar?.memeUrl || null}
        designType={selectedStar?.designType || "sparkle"}
        starId={selectedStar?.id || null}
        canRefresh={canRefreshGif}
        parentPin={lastUsedPin}
        onRefresh={handleGifRefresh}
      />

      {lastUsedPin && (
        <TagsManagerModal
          open={tagsManagerOpen}
          onOpenChange={setTagsManagerOpen}
          parentPin={lastUsedPin}
        />
      )}

      <footer className="fixed bottom-0 left-0 right-0 py-2 bg-background/80 backdrop-blur-sm border-t">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground" data-testid="text-giphy-attribution">
            GIFs powered by{" "}
            <a 
              href="https://giphy.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold hover:text-foreground transition-colors"
              data-testid="link-giphy"
            >
              GIPHY
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
