"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";
import { whatsappLink } from "@/lib/site";

const faqs = [
  {
    q: "O INSS negou meu benefício. E agora?",
    a: "A negativa do INSS não é o fim do caminho — é muito comum e, na maioria das vezes, reversível. Analisamos a carta de indeferimento, o seu CNIS e os documentos do caso para identificar o melhor caminho: recurso administrativo ou ação judicial. Quanto antes você agir, antes recebe o que é seu.",
  },
  {
    q: "Quais documentos preciso para dar entrada na aposentadoria?",
    a: "Em regra: documento de identidade, CPF, carteiras de trabalho, carnês de contribuição e extrato CNIS. Para aposentadoria especial ou rural, documentos que comprovem a atividade (PPP, laudos, notas de produtor). Na consulta, fazemos um checklist personalizado — e orientamos como obter o que faltar.",
  },
  {
    q: "Quanto tempo demora um processo contra o INSS?",
    a: "Varia conforme o tipo de benefício e a região. Recursos administrativos costumam levar meses; ações judiciais nos Juizados Especiais Federais tendem a ser mais céleres que na Justiça comum. Você recebe estimativas realistas desde o início e atualizações constantes do andamento.",
  },
  {
    q: "Um familiar foi preso. O que fazer primeiro?",
    a: "Procure imediatamente a defesa técnica — as primeiras 24 horas são decisivas: é quando ocorre a audiência de custódia, que pode definir a liberdade provisória. Atendemos urgências criminais com prioridade. Não oriente o familiar a prestar declarações sem a presença de advogado.",
  },
  {
    q: "Meu caso será tratado com sigilo?",
    a: "Absolutamente. O sigilo profissional é um dever ético do advogado e um direito seu — em especial nos casos criminais e de saúde. Todas as informações compartilhadas são protegidas, e nosso tratamento de dados segue integralmente a LGPD.",
  },
  {
    q: "Como funciona a primeira consulta?",
    a: "Ouvimos seu caso com atenção, analisamos os documentos disponíveis e apresentamos um panorama claro das possibilidades jurídicas, prazos estimados e custos envolvidos — tudo por escrito e sem juridiquês. Pode ser realizada presencialmente ou por videochamada.",
  },
];

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `faq-panel-${index}`;
  return (
    <Reveal delay={index * 0.06}>
      <div
        className={`glass overflow-hidden rounded-2xl transition-colors duration-300 ${
          open ? "border-accent/40" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="font-display text-base font-semibold text-white md:text-lg">
            {q}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
              open ? "bg-accent text-ink" : "bg-white/8 text-accent"
            }`}
          >
            <Plus size={18} aria-hidden />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-6 text-sm leading-relaxed text-white/60 md:text-base">
                {a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Dúvidas Frequentes"
          title="Perguntas comuns antes de contratar"
        />
        <div className="flex flex-col gap-4">
          {faqs.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="text-white/55">
            Não encontrou sua dúvida?{" "}
            <a
              href={whatsappLink("Olá! Tenho uma dúvida jurídica.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline-offset-4 hover:underline"
            >
              Pergunte diretamente no WhatsApp
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
