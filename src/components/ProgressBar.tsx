interface ProgressBarProps {
  percentage: number;
  current: number;
  required: number;
}

export function ProgressBar({ percentage, current, required }: ProgressBarProps) {
  return (
    <div>
      <div className="flex justify-between text-xs text-charcoal-500 mb-1.5">
        <span>
          {current} / {required} messages
        </span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 bg-charcoal-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
