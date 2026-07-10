import Image from "next/image";

/**
 * Official Samia Karininy Advocacia brand mark: the SK monogram
 * (transparent PNG) paired with the wordmark. Shared by the navbar
 * and the footer, scaled up for "lg".
 */
export default function Logo({
  size = "md",
}: {
  size?: "md" | "lg";
}) {
  const isLg = size === "lg";
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/logo-mark.png"
        alt="Samia Karininy Advocacia"
        width={329}
        height={245}
        priority={!isLg}
        className={isLg ? "h-16 w-auto" : "h-11 w-auto"}
      />
      <span className="flex flex-col" aria-hidden>
        <span
          className={`font-semibold uppercase leading-tight tracking-[0.14em] text-white ${
            isLg ? "text-lg" : "hidden text-sm sm:block"
          }`}
        >
          Samia Karininy
        </span>
        <span
          className={`border-t border-accent/50 pt-0.5 font-semibold uppercase tracking-[0.42em] text-accent ${
            isLg ? "mt-1 text-xs" : "mt-0.5 hidden text-[9px] sm:block"
          }`}
        >
          Advocacia
        </span>
      </span>
    </span>
  );
}
