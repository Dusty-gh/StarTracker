import { useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import StarGrid from "@/components/StarGrid";
import CompletedGoals from "@/components/CompletedGoals";
import AddStarButton from "@/components/AddStarButton";
import PinModal from "@/components/PinModal";
import GoalAchievedModal from "@/components/GoalAchievedModal";
import type { Star, Goal } from "@shared/schema";

const GOAL_SIZE = 20;

const starDesigns = ["sparkle", "cat", "rocket", "trophy", "rainbow"] as const;

const getRandomDesign = () => {
  return starDesigns[Math.floor(Math.random() * starDesigns.length)];
};

export default function Home() {
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [achievedModalOpen, setAchievedModalOpen] = useState(false);
  const [achievedGoalNumber, setAchievedGoalNumber] = useState(0);
  
  const mockAllStars: Star[] = Array.from({ length: 32 }, (_, i) => ({
    id: `star-${i}`,
    designType: getRandomDesign(),
    createdAt: new Date(Date.now() - i * 3600000),
  }));

  const totalStars = mockAllStars.length;
  const currentGoalProgress = totalStars % GOAL_SIZE;
  const completedGoalsCount = Math.floor(totalStars / GOAL_SIZE);

  const currentStars = mockAllStars.slice(0, currentGoalProgress);
  
  const completedGoals: Goal[] = Array.from({ length: completedGoalsCount }, (_, i) => ({
    goalNumber: completedGoalsCount - i,
    completed: true,
    stars: mockAllStars.slice(
      (completedGoalsCount - i - 1) * GOAL_SIZE + currentGoalProgress,
      (completedGoalsCount - i) * GOAL_SIZE + currentGoalProgress
    ),
  }));

  const handleAddStar = () => {
    console.log('Star added!');
    
    if ((totalStars + 1) % GOAL_SIZE === 0) {
      setAchievedGoalNumber(Math.floor((totalStars + 1) / GOAL_SIZE));
      setAchievedModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        <header className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-heading font-bold bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
            Star Tracker
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-medium">
            Complete tasks and earn amazing stars!
          </p>
        </header>

        <div className="space-y-8">
          <ProgressBar current={currentGoalProgress} goal={GOAL_SIZE} />
          
          {currentStars.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-heading font-semibold text-foreground">
                Your Stars
              </h3>
              <StarGrid stars={currentStars} />
            </div>
          )}

          {currentStars.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                Start completing tasks to earn your first stars!
              </p>
            </div>
          )}
        </div>

        {completedGoals.length > 0 && (
          <div className="pt-8 border-t">
            <CompletedGoals goals={completedGoals} />
          </div>
        )}
      </div>

      <AddStarButton onClick={() => setPinModalOpen(true)} />
      
      <PinModal
        open={pinModalOpen}
        onOpenChange={setPinModalOpen}
        onSuccess={handleAddStar}
      />

      <GoalAchievedModal
        open={achievedModalOpen}
        onOpenChange={setAchievedModalOpen}
        goalNumber={achievedGoalNumber}
      />
    </div>
  );
}
