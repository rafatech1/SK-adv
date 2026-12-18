"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./Reveal";
import { whatsappLink } from "@/lib/site";

const groups = [
  {
    name: "Previdenciário",
    lead: "A garantia do benefício que você construiu ao longo da vida.",
    areas: [
      {
        title: "Aposentadorias",
        desc: "Por idade, tempo de contribuição, especial e da pessoa com deficiência. Análise completa do seu histórico no INSS.",
      },
      {
        title: "Benefícios por incapacidade",
        desc: "Auxílio por incapacidade temporária, aposentadoria por invalidez e auxílio-acidente, com preparo para a perícia.",
      },
      {
        title: "BPC / LOAS",
        desc: "Benefício assistencial para idosos e pessoas com deficiência em situação de vulnerabilidade.",
      },
      {
        title: "Pensão por morte",
        desc: "Concessão e restabelecimento de pensão por morte e auxílio-reclusão para dependentes.",
      },
      {
        title: "Revisão de benefícios",
        desc: "Análise de benefícios concedidos com valores incorretos e busca das diferenças devidas.",
      },
      {
        title: "Planejamento previdenciário",
        desc: "Estudo estratégico para você se aposentar no melhor momento e com o melhor benefício possível.",
      },
    ],
  },
  {
    name: "Criminal",
    lead: "Defesa técnica da sua liberdade, desde a primeira hora.",
    areas: [
      {
        title: "Flagrantes e custódia",
        desc: "Atuação imediata após a prisão em flagrante e na audiência de custódia, quando se decide a liberdade provisória.",
      },
      {
        title: "Inquéritos e processo penal",
        desc: "Defesa em inquéritos policiais e em todas as fases do processo, da resposta à acusação aos recursos.",
      },
      {
        title: "Tribunal do Júri",
        desc: "Defesa em plenário construída sobre prova técnica e testemunhal.",
      },
      {
        title: "Habeas corpus e execução penal",
        desc: "Habeas corpus, progressão de regime e demais direitos do apenado.",
      },
    ],
  },
];

export default function PracticeAreas() {
  return (
    <section id="atuacao" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionHeading
          index="02"
          eyebrow="Atuação"
          title="Do INSS"
          italic="aos tribunais."
          subtitle="Atuação especializada na garantia dos seus benefícios junto ao INSS e na defesa da sua liberdade."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          {groups.map((g) => (
            <div key={g.name}>
              <div className="mb-6 flex items-baseline justify-between gap-6">
                <h3 className="font-serif text-4xl italic text-paper">
                  {g.name}
                </h3>
                <p className="hidden max-w-[16rem] text-right text-xs leading-snug text-muted sm:block">
                  {g.lead}
                </p>
              </div>
              <ul className="border-t border-paper/15">
                {g.areas.map((a, i) => (
                  <motion.li
                    key={a.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className="border-b border-paper/15"
                  >
                    <a
                      href={whatsappLink(
                        `Olá! Gostaria de uma consulta sobre ${a.title}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-6 transition-colors hover:bg-paper hover:text-ink sm:px-3"
                    >
                      <span className="pt-1 font-serif text-lg italic text-gold/80 group-hover:text-ink/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block font-display text-2xl uppercase tracking-wide md:text-[1.7rem]">
                          {a.title}
                        </span>
                        <span className="mt-1.5 block max-w-md text-sm leading-relaxed text-paper/55 group-hover:text-ink/70">
                          {a.desc}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        aria-hidden
                        className="mt-1 text-paper/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
