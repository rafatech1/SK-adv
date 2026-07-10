"use client";

import { motion } from "framer-motion";
import {
  CalendarClock,
  HeartPulse,
  Accessibility,
  Users,
  FileSearch,
  LineChart,
  Gavel,
  Scale,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "./Reveal";
import { whatsappLink } from "@/lib/site";

const areas = [
  {
    icon: CalendarClock,
    title: "Aposentadorias",
    desc: "Por idade, tempo de contribuição, especial e da pessoa com deficiência. Análise completa do seu histórico no INSS.",
  },
  {
    icon: HeartPulse,
    title: "Benefícios por Incapacidade",
    desc: "Auxílio por incapacidade temporária, aposentadoria por invalidez e auxílio-acidente, com preparo para a perícia.",
  },
  {
    icon: Accessibility,
    title: "BPC / LOAS",
    desc: "Benefício assistencial para idosos e pessoas com deficiência em situação de vulnerabilidade.",
  },
  {
    icon: Users,
    title: "Pensão por Morte",
    desc: "Concessão e restabelecimento de pensão por morte e auxílio-reclusão para dependentes.",
  },
  {
    icon: FileSearch,
    title: "Revisão de Benefícios",
    desc: "Análise de benefícios concedidos com valores incorretos e busca das diferenças devidas.",
  },
  {
    icon: LineChart,
    title: "Planejamento Previdenciário",
    desc: "Estudo estratégico para você se aposentar no melhor momento e com o melhor benefício possível.",
  },
  {
    icon: Gavel,
    title: "Defesa Criminal",
    desc: "Atuação em inquéritos, prisões em flagrante, audiências de custódia e todas as fases do processo penal.",
  },
  {
    icon: Scale,
    title: "Júri e Execução Penal",
    desc: "Defesa no Tribunal do Júri, habeas corpus, progressão de regime e demais direitos do apenado.",
  },
];

export default function PracticeAreas() {
  return (
    <section id="areas" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 bottom-0 h-[460px] w-[460px] rounded-full bg-accent/8 blur-[170px]"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Áreas de Atuação"
          title="Previdenciário e Criminal"
          subtitle="Atuação especializada na garantia dos seus benefícios junto ao INSS e na defesa da sua liberdade, no formato presencial ou 100% online."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a, i) => (
            <motion.a
              key={a.title}
              href={whatsappLink(
                `Olá! Gostaria de uma consulta sobre ${a.title}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/8 bg-graphite/70 p-7 shadow-premium transition-colors duration-300 hover:border-accent/50"
            >
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/0 blur-2xl transition-all duration-500 group-hover:bg-accent/20"
              />
              <span className="flex h-13 w-13 items-center justify-center rounded-xl bg-accent/12 p-3 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                <a.icon size={24} strokeWidth={2} aria-hidden />
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                {a.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/55">{a.desc}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                Falar sobre meu caso
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
