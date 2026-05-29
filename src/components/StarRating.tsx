export function StarRating({
  rating,
  max = 5,
  size = "sm",
}: {
  rating: number;
  max?: number;
  size?: "sm" | "md";
}) {
  const starSize = size === "md" ? "text-lg" : "text-sm";
  return (
    <div className={`flex items-center gap-0.5 ${starSize}`} aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < Math.round(rating) ? "text-amber-400" : "text-slate-300"}>
          ★
        </span>
      ))}
      <span className="ml-1 text-slate-600">{rating.toFixed(1)}</span>
    </div>
  );
}
