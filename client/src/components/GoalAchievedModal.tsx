import { useEffect } from "react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { Trophy } from "lucide-react";

interface GoalAchievedModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  goalNumber: number;
}

export default function GoalAchievedModal({ open, onOpenChange, goalNumber }: GoalAchievedModalProps) {
  useEffect(() => {
    if (open) {
      const duration = 3000;
      const animationEnd = Date.now() + duration;

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        confetti({
          particleCount: 3,
          angle: randomInRange(55, 125),
          spread: randomInRange(50, 70),
          origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
          colors: ['#fbbf24', '#f472b6', '#22d3ee', '#fb923c', '#c084fc'],
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="sm:max-w-lg text-center border-none bg-gradient-to-br from-primary/20 via-chart-2/20 to-chart-3/20 backdrop-blur-xl"
        data-testid="modal-goal-achieved"
      >
        <div className="flex flex-col items-center gap-6 py-8">
          <div className="relative">
            <div className="absolute inset-0 animate-ping">
              <Trophy className="w-24 h-24 text-chart-2 opacity-75" />
            </div>
            <Trophy className="w-24 h-24 text-chart-2 relative z-10" />
          </div>
          
          <div className="space-y-3">
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-foreground animate-bounce">
              🎉 Goal Achieved! 🎉
            </h2>
            <p className="text-xl md:text-2xl font-heading text-muted-foreground">
              You completed Goal {goalNumber}!
            </p>
            <p className="text-3xl font-bold text-primary">
              20 stars earned!
            </p>
          </div>

          <Button
            size="lg"
            variant="default"
            onClick={() => onOpenChange(false)}
            className="mt-4 text-lg px-8 py-6 h-auto"
            data-testid="button-continue"
          >
            Keep Going! 🚀
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
