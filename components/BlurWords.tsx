"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Scroll-scrubbed text reveal: each word goes from blurred and faint to
 * sharp as the paragraph travels up the viewport. Segments marked italic
 * render in the serif italic.
 */
export type Segment = { text: string; italic?: boolean };

function Word({
  word,
  italic,
  progress,
  range,
}: {
  word: string;
  italic?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const blur = useTransform(progress, range, [10, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span
      style={{ opacity, filter }}
      className={italic ? "italic text-gold" : undefined}
    >
      {word}{" "}
    </motion.span>
  );
}

export default function BlurWords({
  segments,
  className,
}: {
  segments: Segment[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.45"],
  });

  const words = segments.flatMap((s) =>
    s.text
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ w, italic: s.italic })),
  );
  const step = 1 / words.length;

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{segments.map((s) => s.text).join(" ")}</span>
      <span aria-hidden>
        {words.map((x, i) => (
          <Word
            key={i}
            word={x.w}
            italic={x.italic}
            progress={scrollYProgress}
            range={[i * step, Math.min(1, i * step + step * 4)]}
          />
        ))}
      </span>
    </p>
  );
}
