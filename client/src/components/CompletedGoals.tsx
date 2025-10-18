import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import StarGrid from "./StarGrid";
import type { Goal, Star } from "@shared/schema";
import { format } from "date-fns";

interface CompletedGoalsProps {
  goals: Goal[];
  onStarClick?: (star: Star) => void;
}

export default function CompletedGoals({ goals, onStarClick }: CompletedGoalsProps) {
  if (goals.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-heading font-bold text-foreground">
        Completed Goals
      </h2>
      <Accordion type="single" collapsible className="space-y-3">
        {goals.map((goal) => {
          const lastStar = goal.stars[goal.stars.length - 1];
          const completedDate = lastStar ? format(new Date(lastStar.createdAt), "MMM d, yyyy") : "";
          
          return (
            <AccordionItem key={goal.goalNumber} value={`goal-${goal.goalNumber}`} className="border-none">
              <Card className="overflow-hidden" data-testid={`goal-card-${goal.goalNumber}`}>
                <AccordionTrigger className="px-6 py-4 hover:no-underline" data-testid={`button-expand-goal-${goal.goalNumber}`}>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="text-4xl">🏆</div>
                    <div className="flex-1 text-left">
                      <div className="text-lg font-heading font-semibold text-foreground">
                        Goal {goal.goalNumber}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        20/20 stars - Completed {completedDate}
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <StarGrid stars={goal.stars} muted onStarClick={onStarClick} />
                </AccordionContent>
              </Card>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
