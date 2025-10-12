import CompletedGoals from '../CompletedGoals';

export default function CompletedGoalsExample() {
  const mockGoals = [
    {
      goalNumber: 1,
      completed: true,
      stars: Array.from({ length: 20 }, (_, i) => ({
        id: `goal1-star-${i}`,
        designType: ['sparkle', 'cat', 'rocket', 'trophy', 'rainbow'][i % 5],
        createdAt: new Date(Date.now() - (30 + i) * 86400000),
      })),
    },
    {
      goalNumber: 2,
      completed: true,
      stars: Array.from({ length: 20 }, (_, i) => ({
        id: `goal2-star-${i}`,
        designType: ['rainbow', 'trophy', 'rocket', 'cat', 'sparkle'][i % 5],
        createdAt: new Date(Date.now() - (10 + i) * 86400000),
      })),
    },
  ];

  return (
    <div className="p-8">
      <CompletedGoals goals={mockGoals} />
    </div>
  );
}
