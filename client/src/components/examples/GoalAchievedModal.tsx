import { useState } from 'react';
import GoalAchievedModal from '../GoalAchievedModal';
import { Button } from '@/components/ui/button';

export default function GoalAchievedModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Trigger Goal Achieved</Button>
      <GoalAchievedModal
        open={open}
        onOpenChange={setOpen}
        goalNumber={1}
      />
    </div>
  );
}
