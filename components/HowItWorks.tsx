"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Primeiro contato",
    text: "Você chama no WhatsApp, por telefone ou pelo formulário. Urgências criminais têm prioridade e plantão.",
  },
  {
    n: "02",
    title: "Consulta e análise",
    text: "Ouvimos seu caso com atenção e analisamos os documentos — carta do INSS, CNIS, laudos ou o processo criminal.",
  },
  {
    n: "03",
    title: "Estratégia por escrito",
    text: "Você recebe um panorama claro das possibilidades, prazos estimados e honorários, sem juridiquês.",
  },
  {
    n: "04",
    title: "Atuação e acompanhamento",
    text: "A advogada conduz o caso pessoalmente, com atualizações constantes até a solução.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionHeading
          index="01"
          eyebrow="Processo"
          title="Como funciona"
          italic="o atendimento."
          subtitle="Um caminho simples e transparente. Presencial ou 100% online, em qualquer lugar do Brasil."
        />

        <ol className="grid border-paper/10 sm:grid-cols-2 lg:grid-cols-4 lg:border-l">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group flex flex-col gap-4 border-b border-paper/10 py-8 transition-colors hover:bg-paper/[0.03] sm:px-6 lg:border-r lg:border-b-0 lg:px-8 lg:py-4"
            >
              <span className="font-serif text-5xl italic text-paper/35 transition-colors group-hover:text-gold">
                {s.n}
              </span>
              <h3 className="font-display text-2xl uppercase tracking-wide text-paper">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-paper/55">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
