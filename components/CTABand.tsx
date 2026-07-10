"use client";

import { CalendarCheck, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { whatsappLink } from "@/lib/site";

export default function CTABand() {
  return (
    <section aria-label="Chamada para contato" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-graphite to-ink p-10 text-center shadow-premium md:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
          />
          <h2 className="font-display text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Não deixe seu direito esperar.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60 md:text-lg">
            Quanto antes você agir, mais opções jurídicas estarão disponíveis.
            Agende uma consulta e entenda o melhor caminho para o seu caso.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#contato"
              className="btn-metal inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold shadow-glow hover:scale-[1.03] active:scale-95"
            >
              <CalendarCheck size={20} aria-hidden />
              Agendar Consulta
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full glass px-8 py-4 text-base font-semibold text-white transition-all hover:border-accent/60 hover:scale-[1.03] active:scale-95"
            >
              <MessageCircle size={20} aria-hidden />
              Falar no WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
