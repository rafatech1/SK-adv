"use client";

import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import JusticeFigure from "./JusticeFigure";
import { whatsappLink } from "@/lib/site";

export default function CTABand() {
  return (
    <section
      aria-label="Chamada para contato"
      className="relative overflow-hidden border-y border-paper/10 py-24 md:py-36"
    >
      <JusticeFigure className="pointer-events-none absolute -right-40 top-0 h-[130%] w-auto opacity-[0.06]" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal>
          <p className="font-serif text-3xl italic text-gold md:text-4xl">
            Quanto antes você agir, mais opções terá.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-8 font-display text-[15vw] leading-[0.92] uppercase text-paper md:text-[10rem]">
            Não deixe seu
            <br />
            direito esperar.
          </h2>
        </Reveal>
        <Reveal
          delay={0.16}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-7 py-4 text-sm"
          >
            Falar no WhatsApp
            <ChevronRight size={16} aria-hidden />
          </a>
          <a href="#contato" className="btn-ghost px-7 py-4 text-sm">
            Agendar consulta
            <ChevronRight size={16} aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
