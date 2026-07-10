"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Gem, Scale, GraduationCap, Briefcase, Sparkles } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";
import { site } from "@/lib/site";

const timeline = [
  {
    icon: GraduationCap,
    year: "Formação",
    text: "Bacharelado em Direito com especializações em Direito Previdenciário e Ciências Penais.",
  },
  {
    icon: Scale,
    year: "OAB",
    text: "Aprovação na Ordem dos Advogados do Brasil e início da atuação contenciosa.",
  },
  {
    icon: Briefcase,
    year: "Escritório",
    text: "Fundação do escritório próprio com foco em Direito Previdenciário e Criminal.",
  },
  {
    icon: Sparkles,
    year: "Hoje",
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
    <section id="sobre" className="relative overflow-hidden py-24 md:py-32">
      {/* soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-accent/8 blur-[160px]"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Sobre"
          title="Advocacia com escuta, técnica e estratégia"
          subtitle="Cada caso é único. Por isso, cada cliente recebe uma condução jurídica pensada para a sua realidade."
        />

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Portrait */}
          <Reveal className="relative">
            <div className="group relative overflow-hidden rounded-3xl shadow-premium">
              <Image
                src="/advogada-retrato.jpg"
                alt={`${site.lawyer}, advogada`}
                width={1280}
                height={853}
                quality={90}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-xl font-bold text-white">
                  {site.lawyer}
                </p>
                <p className="text-sm text-accent">{site.oab}</p>
              </div>
            </div>
            <div
              aria-hidden
              className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-3xl border border-accent/25"
            />
          </Reveal>

          <div className="flex flex-col gap-10">
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-white/70">
                Advogada especialista em{" "}
                <strong className="text-white">Direito Previdenciário</strong> e{" "}
                <strong className="text-white">Direito Criminal</strong>, dedicada
                a garantir o benefício que você construiu ao longo da vida e a
                defender a liberdade de quem precisa com técnica e coragem. Uma
                atuação marcada pela proximidade com o cliente, comunicação
                clara e preparo rigoroso em cada etapa — do requerimento no INSS
                à tribuna do júri.
              </p>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
              <Reveal delay={0.15} className="glass rounded-2xl p-6">
                <Target className="mb-3 text-accent" size={26} aria-hidden />
                <h3 className="font-display text-lg font-bold text-white">
                  Missão
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  Proteger direitos com estratégia, agilidade e um atendimento
                  verdadeiramente humano, do primeiro contato à solução.
                </p>
              </Reveal>
              <Reveal delay={0.22} className="glass rounded-2xl p-6">
                <Gem className="mb-3 text-accent" size={26} aria-hidden />
                <h3 className="font-display text-lg font-bold text-white">
                  Valores
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  Ética, transparência, sigilo absoluto, excelência técnica e
                  respeito à história de cada cliente.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <h3 className="mb-4 font-display text-lg font-bold text-white">
                Áreas de especialidade
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {expertise.map((e) => (
                  <li
                    key={e}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Animated timeline */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <h3 className="mb-10 text-center font-display text-2xl font-bold text-white md:text-3xl">
              Trajetória
            </h3>
          </Reveal>
          <div className="relative">
            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-accent/60 via-white/15 to-accent/60 lg:block"
            />
            <div className="grid gap-8 lg:grid-cols-4">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                  className="relative flex flex-col items-start gap-3 lg:items-center lg:text-center"
                >
                  <span className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-ink text-accent shadow-glow">
                    <t.icon size={20} aria-hidden />
                  </span>
                  <p className="font-display text-base font-bold text-accent">
                    {t.year}
                  </p>
                  <p className="text-sm leading-relaxed text-white/60">
                    {t.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
