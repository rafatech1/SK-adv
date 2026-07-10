"use client";

import { motion } from "framer-motion";
import { FileCheck2, HeartPulse, Gavel, Scale } from "lucide-react";
import { SectionHeading } from "./Reveal";

const cases = [
  {
    icon: FileCheck2,
    area: "Previdenciário",
    title: "Aposentadoria especial reconhecida",
    text: "Tempo de exposição a agentes nocivos comprovado após o INSS negar o pedido, garantindo a aposentadoria do segurado.",
  },
  {
    icon: HeartPulse,
    area: "Previdenciário",
    title: "Benefício por incapacidade restabelecido",
    text: "Auxílio cortado indevidamente foi restabelecido com o pagamento das parcelas em atraso desde a cessação.",
  },
  {
    icon: Gavel,
    area: "Criminal",
    title: "Liberdade em audiência de custódia",
    text: "Atuação imediata após prisão em flagrante assegurou a liberdade provisória e a defesa técnica desde a primeira hora.",
  },
  {
    icon: Scale,
    area: "Criminal",
    title: "Absolvição no Tribunal do Júri",
    text: "Defesa em plenário construída sobre prova técnica e testemunhal resultou na absolvição do acusado.",
  },
];

export default function CaseResults() {
  return (
    <section
      id="resultados"
      className="relative border-y border-white/5 bg-graphite/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Atuações"
          title="Soluções alcançadas"
          subtitle="Veja alguns exemplos de atuações e soluções alcançadas para nossos clientes."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cases.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col gap-3 rounded-2xl border border-white/8 bg-ink/60 p-7 shadow-premium transition-colors hover:border-accent/40"
            >
              <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/12 text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
                <c.icon size={22} aria-hidden />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {c.area}
              </span>
              <h3 className="font-display text-base font-bold leading-snug text-white">
                {c.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/55">{c.text}</p>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-white/35"
        >
          Os exemplos acima ilustram atuações reais com detalhes alterados para
          preservar o sigilo profissional. Cada caso possui particularidades
          próprias e resultados anteriores não constituem garantia ou promessa
          de resultados futuros, nos termos do Código de Ética e Disciplina da
          OAB.
        </motion.p>
      </div>
    </section>
  );
}
