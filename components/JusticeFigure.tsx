/**
 * Lady Justice silhouette: blindfolded, sword raised in one hand and
 * scales in the other. Drawn in paper-white on black; the torso fades
 * down into the page so the portrait can "emerge" from it.
 */
import { useId } from "react";
import FullJustice from "./FullJustice";

export default function JusticeFigure({
  className,
  glow = false,
  full = false,
}: {
  className?: string;
  /** Keep the torso lit further down (used behind a cut-out portrait). */
  glow?: boolean;
  /** Whole figure, no portrait: a tapering lit robe down to the bottom. */
  full?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const fade = `jf-fade-${uid}`;
  const mask = `jf-mask-${uid}`;
  const soft = `jf-soft-${uid}`;
  const lit = glow;
  if (full) return <FullJustice className={className} />;
  return (
    <svg
      viewBox="0 -40 1000 760"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient
          id={fade}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2="720"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset={lit ? "0.5" : "0.3"} stopColor="#fff" />
          <stop
            offset={lit ? "0.72" : "0.4"}
            stopColor="#fff"
            stopOpacity="0.55"
          />
          <stop
            offset={lit ? "0.98" : "0.5"}
            stopColor="#fff"
            stopOpacity="0"
          />
        </linearGradient>
        <mask
          id={mask}
          maskUnits="userSpaceOnUse"
          x="0"
          y="-40"
          width="1000"
          height="760"
        >
          <rect y="-40" width="1000" height="760" fill={`url(#${fade})`} />
        </mask>
        <filter id={soft} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
      </defs>

      <g
        fill="#f2f0eb"
        stroke="#f2f0eb"
        mask={`url(#${mask})`}
        filter={`url(#${soft})`}
      >
        {/* Torso and shoulders */}
        <path
          stroke="none"
          d="M500 268c-40 0-74 10-104 26-30 16-44 40-48 78l-18 348h340l-18-348c-4-38-18-62-48-78-30-16-64-26-104-26z"
        />
        {/* Drapery folds (cut in black) */}
        <g stroke="#0b0b0c" strokeWidth="3" fill="none" opacity="0.55">
          <path d="M470 330c-6 80-14 200-30 390" />
          <path d="M532 330c6 80 14 200 30 390" />
          <path d="M440 300c30 20 90 20 120 0" />
        </g>

        {/* Neck */}
        <rect x="478" y="228" width="44" height="52" rx="18" stroke="none" />

        {/* Arms */}
        <path
          d="M398 300 C360 280 320 250 272 196"
          strokeWidth="40"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M602 300 C650 270 690 210 716 140"
          strokeWidth="40"
          strokeLinecap="round"
          fill="none"
        />

        {/* Sword: blade, guard, grip, pommel, fist */}
        <path stroke="none" d="M258 0h26v150h-26z" />
        <path stroke="none" d="M258 0l13 -24 13 24z" />
        <rect x="214" y="146" width="114" height="16" rx="8" stroke="none" />
        <rect x="262" y="160" width="18" height="46" stroke="none" />
        <circle cx="271" cy="216" r="12" stroke="none" />
        <ellipse cx="271" cy="186" rx="26" ry="30" stroke="none" />

        {/* Scales: fist, ring, post, beam, chains, pans */}
        <ellipse cx="718" cy="112" rx="24" ry="28" stroke="none" />
        <circle cx="718" cy="148" r="14" fill="none" strokeWidth="6" />
        <path d="M718 160v30" strokeWidth="8" fill="none" />
        <path
          d="M624 192h188"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="718" cy="192" r="10" stroke="none" />
        <g strokeWidth="2.5" fill="none" strokeDasharray="5 3">
          <path d="M630 196 600 286" />
          <path d="M630 196 660 286" />
          <path d="M806 196 776 286" />
          <path d="M806 196 836 286" />
        </g>
        <path stroke="none" d="M590 286h80c0 22-18 34-40 34s-40-12-40-34z" />
        <path stroke="none" d="M766 286h80c0 22-18 34-40 34s-40-12-40-34z" />

        {/* Head and hair bun */}
        <ellipse cx="500" cy="180" rx="54" ry="64" stroke="none" />
        <circle cx="500" cy="104" r="30" stroke="none" />
        <path
          stroke="none"
          d="M446 168c4-46 28-70 54-70s50 24 54 70c-14-22-32-34-54-34s-40 12-54 34z"
        />
      </g>

      {/* Blindfold, lips and hair line — cut in ink so they read at a glance */}
      <g fill="#0b0b0c">
        <path d="M442 160c34 8 82 8 116 0v26c-34 8-82 8-116 0z" />
        <path d="M556 166c22-6 40-6 58 4-14 2-26 8-34 16 12-2 24 0 34 6-20 4-40 0-58-8z" />
        <path d="M486 214c8-4 20-4 28 0-6 8-22 8-28 0z" />
        <path
          d="M470 120c18-8 42-8 60 0"
          stroke="#0b0b0c"
          strokeWidth="3"
          fill="none"
        />
      </g>
    </svg>
  );
}
