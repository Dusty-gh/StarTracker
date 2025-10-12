import StarGrid from '../StarGrid';

export default function StarGridExample() {
  const mockStars = Array.from({ length: 12 }, (_, i) => ({
    id: `star-${i}`,
    designType: ['sparkle', 'cat', 'rocket', 'trophy', 'rainbow'][i % 5],
    createdAt: new Date(Date.now() - i * 86400000),
  }));

  return (
    <div className="p-8 space-y-8">
      <div>
        <h3 className="text-lg font-bold mb-4">Active Stars</h3>
        <StarGrid stars={mockStars} />
      </div>
      <div>
        <h3 className="text-lg font-bold mb-4">Completed (Muted)</h3>
        <StarGrid stars={mockStars.slice(0, 6)} muted />
      </div>
    </div>
  );
}
