interface CircularProgressProps {
  percent: number;
  valueLabel: string;
  subLabel: string;
  trackColorClass?: string;
  ringColorClass?: string;
}

const RADIUS = 70;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function CircularProgress({
  percent,
  valueLabel,
  subLabel,
  trackColorClass = "text-slate-100",
  ringColorClass = "text-navy-800",
}: CircularProgressProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  const offset = CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <div className="relative flex items-center justify-center py-2">
      <svg
        width="160"
        height="160"
        viewBox="0 0 160 160"
        role="img"
        aria-label={`${valueLabel} ${subLabel}, ${clamped}% of target`}
      >
        <circle
          className={trackColorClass}
          cx="80"
          cy="80"
          r={RADIUS}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="12"
        />
        <circle
          className={ringColorClass}
          cx="80"
          cy="80"
          r={RADIUS}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
            transition: "stroke-dashoffset 0.6s ease",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-bold text-navy-900">{valueLabel}</span>
        <span className="text-xs font-medium text-slate-500">{subLabel}</span>
      </div>
    </div>
  );
}
