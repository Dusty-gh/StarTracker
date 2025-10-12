import AddStarButton from '../AddStarButton';

export default function AddStarButtonExample() {
  return (
    <div className="p-8 h-96 relative">
      <p className="text-muted-foreground">Fixed button in bottom-right corner</p>
      <AddStarButton onClick={() => console.log('Add star clicked')} />
    </div>
  );
}
