import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface AddStarButtonProps {
  onClick: () => void;
}

export default function AddStarButton({ onClick }: AddStarButtonProps) {
  return (
    <Button
      size="icon"
      variant="default"
      onClick={onClick}
      className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-2xl bg-gradient-to-br from-primary to-chart-1 hover:scale-110 transition-transform z-50"
      data-testid="button-add-star"
    >
      <Plus className="w-8 h-8" />
    </Button>
  );
}
