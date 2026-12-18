"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(10px)" },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, delay, ease },
  }),
};

export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "span" | "h2" | "h3" | "p" | "li";
}) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-70px" }}
    >
      {children}
    </Tag>
  );
}

/**
 * Editorial section header: numbered eyebrow, giant condensed title with an
 * optional italic-serif tail, and a short lead paragraph on the right.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  italic,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  italic?: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-14 grid gap-6 border-t border-paper/10 pt-8 md:mb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
      <div>
        <Reveal>
          <span className="eyebrow">
            <span className="text-gold">{index}</span> {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-paper md:text-7xl">
            {title}
            {italic ? (
              <>
                <br />
                <span className="italic text-gold">{italic}</span>
              </>
            ) : null}
          </h2>
        </Reveal>
      </div>
      {subtitle ? (
        <Reveal delay={0.16}>
          <p className="max-w-md text-base leading-relaxed text-paper/55">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
