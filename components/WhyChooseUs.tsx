"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Reveal";

const benefits = [
  {
    title: "Defesa estratégica",
    desc: "Cada caso é estudado a fundo antes de qualquer ação. Estratégia definida em conjunto com você, com objetivos claros.",
  },
  {
    title: "Comunicação rápida",
    desc: "Você nunca fica sem resposta. Atualizações constantes do seu processo por WhatsApp, e-mail ou telefone.",
  },
  {
    title: "Atendimento personalizado",
    desc: "Nada de tratamento em massa: você fala diretamente com a advogada responsável pelo seu caso.",
  },
  {
    title: "Segurança jurídica",
    desc: "Documentação rigorosa, prazos monitorados e total conformidade legal em cada movimento.",
  },
  {
    title: "Especialização real",
    desc: "Foco total em Direito Previdenciário e Criminal: centenas de casos conduzidos junto ao INSS, à Justiça Federal e ao juízo criminal.",
  },
  {
    title: "Transparência total",
    desc: "Honorários claros desde o início e linguagem acessível — você entende cada etapa do que está acontecendo.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="diferenciais" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionHeading
          index="04"
          eyebrow="Diferenciais"
          title="Por que escolher"
          italic="este escritório."
          subtitle="Mais do que representação jurídica: uma parceria de confiança na defesa dos seus interesses."
        />

        <div className="grid border-t border-l border-paper/10 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group relative border-r border-b border-paper/10 p-8 transition-colors duration-300 hover:bg-paper/[0.035] md:p-10"
            >
              <span className="font-serif text-sm italic text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-3xl uppercase leading-none tracking-wide text-paper">
                {b.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-paper/55">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
