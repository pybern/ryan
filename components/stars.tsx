export function Stars({
  rating,
  size = "text-base",
}: {
  rating: number;
  size?: string;
}) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span
      className={`relative inline-block leading-none ${size}`}
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      <span aria-hidden className="tracking-tight text-fog">
        ★★★★★
      </span>
      <span
        aria-hidden
        className="absolute inset-0 overflow-hidden whitespace-nowrap tracking-tight text-honey-500"
        style={{ width: `${pct}%` }}
      >
        ★★★★★
      </span>
    </span>
  );
}
