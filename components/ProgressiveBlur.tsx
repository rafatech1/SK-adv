/**
 * Progressive "frosted" blur: stacked backdrop-filter layers whose blur
 * doubles while each layer's mask starts lower, so whatever sits behind
 * goes from sharp to fully frosted along the chosen direction. A grain
 * layer on top gives the "fosco com grão" finish.
 */
export default function ProgressiveBlur({
  className = "",
  layers = 7,
  maxBlur = 48,
  direction = "down",
  grain = 0.22,
}: {
  className?: string;
  layers?: number;
  maxBlur?: number;
  direction?: "down" | "up";
  grain?: number;
}) {
  const to = direction === "down" ? "to bottom" : "to top";
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      {Array.from({ length: layers }).map((_, i) => {
        const blur = maxBlur / Math.pow(2, layers - 1 - i);
        const start = (i / layers) * 100;
        const full = ((i + 1) / layers) * 100;
        const mask = `linear-gradient(${to}, transparent ${start}%, black ${full}%)`;
        return (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        );
      })}
      {grain > 0 ? (
        <div
          className="noise absolute inset-0 mix-blend-overlay"
          style={{
            opacity: grain,
            maskImage: `linear-gradient(${to}, transparent, black 45%, black 60%, transparent)`,
            WebkitMaskImage: `linear-gradient(${to}, transparent, black 45%, black 60%, transparent)`,
          }}
        />
      ) : null}
    </div>
  );
}
