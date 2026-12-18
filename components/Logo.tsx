import Image from "next/image";

/**
 * Samia Karininy Advocacia wordmark: SK monogram, italic serif name and a
 * small tracked-caps line, after the editorial header of the new design.
 */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const isLg = size === "lg";
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/logo-mark.png"
        alt=""
        width={329}
        height={245}
        priority={!isLg}
        className={`w-auto grayscale ${isLg ? "h-12" : "h-8"}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif italic text-gold ${isLg ? "text-3xl" : "text-[1.45rem]"}`}
        >
          Samia Karininy
        </span>
        <span
          className={`mt-1 uppercase text-muted ${
            isLg
              ? "text-[11px] tracking-[0.34em]"
              : "text-[9px] tracking-[0.3em]"
          }`}
        >
          Advocacia
        </span>
      </span>
    </span>
  );
}
