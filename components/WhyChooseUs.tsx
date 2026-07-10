"use client";

import { motion } from "framer-motion";
import {
  Crosshair,
  MessagesSquare,
  HeartHandshake,
  Lock,
  Medal,
  Eye,
} from "lucide-react";
import { SectionHeading } from "./Reveal";

const benefits = [
  {
    icon: Crosshair,
    title: "Defesa Estratégica",
    desc: "Cada caso é estudado a fundo antes de qualquer ação. Estratégia definida em conjunto com você, com objetivos claros.",
  },
  {
    icon: MessagesSquare,
    title: "Comunicação Rápida",
    desc: "Você nunca fica sem resposta. Atualizações constantes do seu processo por WhatsApp, e-mail ou telefone.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento Personalizado",
    desc: "Nada de tratamento em massa: você fala diretamente com a advogada responsável pelo seu caso.",
  },
  {
    icon: Lock,
    title: "Segurança Jurídica",
    desc: "Documentação rigorosa, prazos monitorados e total conformidade legal em cada movimento.",
  },
  {
    icon: Medal,
    title: "Especialização Real",
    desc: "Foco total em Direito Previdenciário e Criminal: centenas de casos conduzidos junto ao INSS, à Justiça Federal e ao juízo criminal.",
  },
  {
    icon: Eye,
    title: "Transparência Total",
    desc: "Honorários claros desde o início e linguagem acessível — você entende cada etapa do que está acontecendo.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="diferenciais"
      className="relative border-y border-white/5 bg-graphite/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Por que escolher nosso escritório"
          subtitle="Mais do que representação jurídica: uma parceria de confiança na defesa dos seus interesses."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: (i % 3) * 0.12 }}
              whileHover={{ y: -6 }}
              className="group glass relative overflow-hidden rounded-2xl p-8 transition-colors duration-300 hover:border-accent/40"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/12 text-accent transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-ink">
                <b.icon size={22} strokeWidth={2} aria-hidden />
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                {b.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
