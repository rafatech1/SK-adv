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
    <div className="border-b border-paper/15">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-7 text-left"
      >
        <span className="pt-1 font-serif text-lg italic text-gold/80">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-display text-2xl uppercase leading-tight tracking-wide text-paper/90 transition-colors group-hover:text-paper md:text-3xl">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-paper/25 text-paper"
        >
          <Plus size={16} aria-hidden />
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
            <p className="max-w-3xl pb-8 pl-14 leading-relaxed text-paper/60">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="duvidas" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionHeading
          index="07"
          eyebrow="Dúvidas"
          title="O que todo mundo"
          italic="pergunta primeiro."
        />
        <div className="border-t border-paper/15">
          {faqs.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>
        <Reveal delay={0.1} className="mt-10">
          <p className="text-paper/55">
            Não encontrou sua dúvida?{" "}
            <a
              href={whatsappLink("Olá! Tenho uma dúvida jurídica.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif text-lg italic text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-paper"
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
