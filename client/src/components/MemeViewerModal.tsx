import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { X, Star as StarIcon, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import type { Star } from "@shared/schema";

interface MemeViewerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  memeUrl: string | null;
  designType: string;
  starId?: string | null;
  canRefresh?: boolean;
  parentPin?: string | null;
  onRefresh?: (updatedStar: Star) => void;
}

export default function MemeViewerModal({ 
  open, 
  onOpenChange, 
  memeUrl,
  designType,
  starId,
  canRefresh = false,
  parentPin,
  onRefresh
}: MemeViewerModalProps) {
  const [imageError, setImageError] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (!starId || !parentPin) return;
    
    setIsRefreshing(true);
    setImageError(false);
    
    try {
      const res = await fetch(`/api/stars/${starId}/refresh-gif`, {
        method: "PATCH",
        headers: {
          "X-Parent-Key": parentPin,
        },
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Failed to refresh GIF");
      }

      const updatedStar = await res.json();
      onRefresh?.(updatedStar);
    } catch (error) {
      console.error("Error refreshing GIF:", error);
      setImageError(true);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="sm:max-w-3xl p-0 overflow-hidden bg-transparent border-none shadow-2xl"
        data-testid="modal-meme-viewer"
        aria-describedby="meme-description"
      >
        <VisuallyHidden>
          <DialogTitle>Star Reward</DialogTitle>
          <p id="meme-description">View your earned star reward</p>
        </VisuallyHidden>
        
        <div className="relative">
          <div className="absolute top-2 right-2 z-10 flex gap-2">
            {canRefresh && (
              <Button
                size="icon"
                variant="ghost"
                className="bg-background/80 backdrop-blur-sm hover:bg-background"
                onClick={handleRefresh}
                disabled={isRefreshing}
                data-testid="button-refresh-gif"
              >
                <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
              </Button>
            )}
            <Button
              size="icon"
              variant="ghost"
              className="bg-background/80 backdrop-blur-sm hover:bg-background"
              onClick={() => onOpenChange(false)}
              data-testid="button-close-meme"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          {memeUrl && !imageError ? (
            <img
              src={memeUrl}
              alt={`${designType} star meme`}
              className="w-full h-auto rounded-lg"
              onError={() => setImageError(true)}
              data-testid="img-meme-full"
            />
          ) : (
            <div 
              className="w-full h-96 flex items-center justify-center gap-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg"
              data-testid="div-no-meme"
            >
              <StarIcon className="w-8 h-8 text-white fill-white" />
              <p className="text-white text-xl font-heading">Звезда заработана!</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
