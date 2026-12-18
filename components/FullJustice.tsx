/**
 * Full-length Lady Justice, used when the hero shows the statue alone.
 * Flat paper-white figure on black, with details cut in ink: blindfold with
 * loose ties, hair bun, sword raised in one fist, scales hanging from the
 * other, and a classical gown (draped bodice, high belt, overfold and a long
 * pleated skirt) shaded at the sides for volume. Fades out at the plinth.
 */
import { useId } from "react";

const PAPER = "#f2f0eb";
const INK = "#0b0b0c";

const GOWN =
  "M404 298C392 320 396 350 414 372C428 390 446 404 452 418C448 440 438 470 434 510C430 570 424 630 408 692C430 700 452 694 474 700C500 708 526 698 552 702C580 708 608 700 634 694C618 650 604 600 594 556C584 506 568 462 552 426C554 404 572 390 586 372C604 350 608 320 596 298C566 278 534 268 500 268C466 268 434 278 404 298Z";

export default function FullJustice({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const fade = `fj-fade-${uid}`;
  const mask = `fj-mask-${uid}`;
  const halo = `fj-halo-${uid}`;
  const shade = `fj-shade-${uid}`;
  const gownClip = `fj-gown-${uid}`;

  return (
    <svg
      viewBox="0 -40 1000 760"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        {/* Bottom fade into the page */}
        <linearGradient
          id={fade}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2="720"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.76" stopColor="#fff" />
          <stop offset="0.9" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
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
        <filter id={halo} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="50" />
        </filter>
        {/* Side shading so the gown reads as round, lit from the front */}
        <linearGradient
          id={shade}
          gradientUnits="userSpaceOnUse"
          x1="400"
          y1="0"
          x2="632"
          y2="0"
        >
          <stop offset="0" stopColor={INK} stopOpacity="0.42" />
          <stop offset="0.24" stopColor={INK} stopOpacity="0.06" />
          <stop offset="0.5" stopColor={INK} stopOpacity="0" />
          <stop offset="0.72" stopColor={INK} stopOpacity="0.08" />
          <stop offset="1" stopColor={INK} stopOpacity="0.5" />
        </linearGradient>
        <clipPath id={gownClip}>
          <path d={GOWN} />
        </clipPath>
      </defs>

      {/* Soft light behind the figure */}
      <ellipse
        cx="500"
        cy="420"
        rx="230"
        ry="300"
        fill={PAPER}
        opacity="0.14"
        filter={`url(#${halo})`}
        mask={`url(#${mask})`}
      />

      <g mask={`url(#${mask})`}>
        {/* ── Gown with side shading and drapery cut in ink ── */}
        <path d={GOWN} fill={PAPER} />
        <rect x="390" y="704" width="252" height="16" rx="3" fill={PAPER} />
        <g clipPath={`url(#${gownClip})`}>
          <rect
            x="390"
            y="428"
            width="260"
            height="292"
            fill={`url(#${shade})`}
          />
        </g>
        <g stroke={INK} fill="none" strokeLinecap="round">
          {/* Neckline */}
          <path d="M452 300C472 322 528 322 548 300" strokeWidth="3" />
          {/* Himation sash, from one shoulder across to the belt */}
          <path d="M444 304C478 332 520 370 556 404" strokeWidth="2.6" />
          <path d="M434 330C468 356 506 390 538 414" strokeWidth="2.6" />
          <path
            d="M452 322C478 344 506 368 530 392M446 342C470 362 494 384 514 402"
            strokeWidth="1.4"
            opacity="0.4"
          />
          {/* Gathered bodice under the sash */}
          <path
            d="M540 330C546 350 548 372 546 396M520 312C526 330 530 344 532 360"
            strokeWidth="1.6"
            opacity="0.45"
          />
          {/* High belt with knot and hanging cords */}
          <path d="M450 406C484 416 518 416 552 406" strokeWidth="3" />
          <path d="M452 420C486 430 516 430 550 420" strokeWidth="3" />
          <circle cx="500" cy="421" r="6.5" fill={INK} stroke="none" />
          <path
            d="M498 427c-4 14-8 26-6 40M503 427c4 12 9 22 10 36"
            strokeWidth="1.8"
            opacity="0.6"
          />
          {/* Overfold with a scalloped hem */}
          <path
            d="M458 430C454 448 454 466 460 482M544 430C548 448 548 466 542 482"
            strokeWidth="1.8"
            opacity="0.5"
          />
          <path
            d="M438 488C456 498 468 482 486 494C504 506 518 484 536 496C552 506 566 490 576 494"
            strokeWidth="2.8"
          />
          {/* Skirt pleats swept toward the scales */}
          <path
            d="M464 500C454 570 448 630 438 698"
            strokeWidth="2.4"
            opacity="0.7"
          />
          <path
            d="M490 502C494 570 490 630 486 702"
            strokeWidth="1.8"
            opacity="0.5"
          />
          <path
            d="M514 502C524 570 532 630 542 702"
            strokeWidth="2.4"
            opacity="0.7"
          />
          <path
            d="M540 500C560 566 580 630 602 698"
            strokeWidth="2.4"
            opacity="0.7"
          />
          <path
            d="M560 510C578 572 600 636 620 694"
            strokeWidth="1.6"
            opacity="0.45"
          />
          <path
            d="M416 690C436 680 456 694 476 686M560 696C580 688 600 700 624 690"
            strokeWidth="1.6"
            opacity="0.4"
          />
        </g>

        {/* ── Upper figure: the original head, arms, sword and scales ── */}
        <g fill={PAPER} stroke={PAPER}>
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
      </g>
    </svg>
  );
}
