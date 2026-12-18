"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Reveal";

const cases = [
  {
    area: "Previdenciário",
    title: "Aposentadoria especial reconhecida",
    text: "Tempo de exposição a agentes nocivos comprovado após o INSS negar o pedido, garantindo a aposentadoria do segurado.",
  },
  {
    area: "Previdenciário",
    title: "Benefício por incapacidade restabelecido",
    text: "Auxílio cortado indevidamente foi restabelecido com o pagamento das parcelas em atraso desde a cessação.",
  },
  {
    area: "Criminal",
    title: "Liberdade em audiência de custódia",
    text: "Atuação imediata após prisão em flagrante assegurou a liberdade provisória e a defesa técnica desde a primeira hora.",
  },
  {
    area: "Criminal",
    title: "Absolvição no Tribunal do Júri",
    text: "Defesa em plenário construída sobre prova técnica e testemunhal resultou na absolvição do acusado.",
  },
];

export default function CaseResults() {
  return (
    <section
      id="resultados"
      className="relative border-t border-paper/10 bg-graphite py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionHeading
          index="06"
          eyebrow="Atuações"
          title="Soluções"
          italic="alcançadas."
          subtitle="Alguns exemplos de atuações e soluções alcançadas para nossos clientes."
        />

        <div className="grid gap-px bg-paper/10 md:grid-cols-2 lg:grid-cols-4">
          {cases.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col gap-4 bg-graphite p-8"
            >
              <span className="text-[11px] uppercase tracking-[0.24em] text-muted">
                {c.area}
              </span>
              <h3 className="font-display text-2xl uppercase leading-tight tracking-wide text-paper">
                {c.title}
              </h3>
              <p className="text-sm leading-relaxed text-paper/55">{c.text}</p>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-paper/35">
          Os exemplos acima ilustram atuações reais com detalhes alterados para
          preservar o sigilo profissional. Cada caso possui particularidades
          próprias e resultados anteriores não constituem garantia ou promessa
          de resultados futuros, nos termos do Código de Ética e Disciplina da
          OAB.
        </p>
      </div>
    </section>
  );
}
