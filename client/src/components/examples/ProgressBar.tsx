import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="p-8 space-y-8">
      <ProgressBar current={12} goal={20} />
      <ProgressBar current={19} goal={20} />
      <ProgressBar current={5} goal={20} />
    </div>
  );
}
