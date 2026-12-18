"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

const timeline = [
  {
    step: "Formação",
    text: "Bacharelado em Direito com especializações em Direito Previdenciário e Ciências Penais.",
  },
  {
    step: "OAB",
    text: "Aprovação na Ordem dos Advogados do Brasil e início da atuação contenciosa.",
  },
  {
    step: "Escritório",
    text: "Fundação do escritório próprio com foco em Direito Previdenciário e Criminal.",
  },
  {
    step: "Hoje",
    text: "Mais de 500 clientes atendidos com atuação presencial e 100% online.",
  },
];

const expertise = [
  "Direito Previdenciário",
  "Aposentadorias e Benefícios do INSS",
  "BPC / LOAS",
  "Revisão de Benefícios",
  "Direito Criminal",
  "Tribunal do Júri",
  "Habeas Corpus",
  "Execução Penal",
];

export default function About() {
  return (
    <section
      id="advogada"
      className="relative border-t border-paper/10 bg-graphite py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {/* Portrait */}
          <Reveal className="relative lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/advogada-retrato.jpg"
                alt={`${site.lawyer}, advogada`}
                fill
                quality={90}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_15%] grayscale contrast-[1.05]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between border-t border-paper/15 pt-4">
              <p className="font-serif text-2xl italic text-paper">
                Dra. {site.lawyer}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                {site.oab}
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="text-paper/80">03</span> A advogada
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-paper md:text-7xl">
                Escuta, técnica
                <br />
                <span className="italic text-gold">e estratégia.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-8 font-serif text-2xl leading-snug text-paper/85 md:text-[1.75rem]">
                Advogada especialista em Direito Previdenciário e Direito
                Criminal, dedicada a garantir o benefício que você construiu ao
                longo da vida e a defender a liberdade de quem precisa com
                técnica e coragem.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-2xl leading-relaxed text-paper/55">
                Uma atuação marcada pela proximidade com o cliente, comunicação
                clara e preparo rigoroso em cada etapa — do requerimento no INSS
                à tribuna do júri. Cada caso é único; por isso, cada cliente
                recebe uma condução jurídica pensada para a sua realidade.
              </p>
            </Reveal>

            <div className="mt-12 grid border-t border-paper/15 sm:grid-cols-2">
              <Reveal
                delay={0.1}
                className="border-b border-paper/15 py-7 sm:border-r sm:pr-8"
              >
                <h3 className="font-display text-2xl uppercase tracking-wide text-paper">
                  Missão
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/55">
                  Proteger direitos com estratégia, agilidade e um atendimento
                  verdadeiramente humano, do primeiro contato à solução.
                </p>
              </Reveal>
              <Reveal
                delay={0.16}
                className="border-b border-paper/15 py-7 sm:pl-8"
              >
                <h3 className="font-display text-2xl uppercase tracking-wide text-paper">
                  Valores
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/55">
                  Ética, transparência, sigilo absoluto, excelência técnica e
                  respeito à história de cada cliente.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="mt-10">
              <h3 className="eyebrow mb-5">Áreas de especialidade</h3>
              <ul className="flex flex-wrap gap-2">
                {expertise.map((e) => (
                  <li
                    key={e}
                    className="border border-paper/15 px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-paper/70 transition-colors hover:border-paper hover:text-paper"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Trajectory */}
            <div className="mt-14">
              <h3 className="eyebrow mb-6">Trajetória</h3>
              <ol className="relative border-l border-paper/15">
                {timeline.map((t, i) => (
                  <motion.li
                    key={t.step}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                    className="relative pb-8 pl-8 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className="absolute -left-[5px] top-2 h-[9px] w-[9px] rotate-45 bg-paper"
                    />
                    <p className="font-serif text-xl italic text-paper">
                      {t.step}
                    </p>
                    <p className="mt-1 max-w-lg text-sm leading-relaxed text-paper/55">
                      {t.text}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
