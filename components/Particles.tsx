"use client";

import { useMemo } from "react";

/**
 * Subtle floating orange particles rendered behind all content.
 * Pure CSS animation — negligible cost, disabled by prefers-reduced-motion.
 */
export default function Particles({ count = 18 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // Deterministic pseudo-random layout so SSR and client markup match.
        const seed = (i * 2654435761) % 1000;
        const seed2 = (i * 40503 + 17) % 1000;
        return {
          left: `${(seed / 1000) * 100}%`,
          top: `${(seed2 / 1000) * 100}%`,
          size: 2 + (seed % 4),
          delay: `${(seed2 % 90) / 10}s`,
          duration: `${11 + (seed % 9)}s`,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute animate-float rounded-full bg-accent/40"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
