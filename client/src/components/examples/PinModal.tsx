import { useState } from 'react';
import PinModal from '../PinModal';
import { Button } from '@/components/ui/button';

export default function PinModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open PIN Modal</Button>
      <PinModal
        open={open}
        onOpenChange={setOpen}
        onSuccess={() => console.log('PIN correct! Star added')}
      />
    </div>
  );
}
