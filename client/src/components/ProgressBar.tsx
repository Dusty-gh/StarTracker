import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  current: number;
  goal: number;
}

export default function ProgressBar({ current, goal }: ProgressBarProps) {
  const percentage = (current / goal) * 100;
  const isNearGoal = current >= goal - 2 && current < goal;

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Current Goal Progress
        </h2>
        <div className="text-3xl font-heading font-bold text-primary">
          {current}/{goal}
        </div>
      </div>
      <div className="relative">
        <Progress 
          value={percentage} 
          className={`h-8 md:h-12 ${isNearGoal ? 'animate-pulse' : ''}`}
          data-testid="progress-bar-current"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm md:text-base font-bold text-foreground mix-blend-difference">
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
    </div>
  );
}
