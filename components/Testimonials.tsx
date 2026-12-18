"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    name: "Maria José S.",
    area: "Aposentadoria",
    text: "Depois de dois anos brigando sozinha com o INSS, a Dra. Samia analisou todo o meu histórico, encontrou vínculos que faltavam e conseguiu minha aposentadoria. Ela explica tudo com uma paciência que eu nunca tinha visto.",
  },
  {
    name: "Roberto A.",
    area: "Defesa Criminal",
    text: "No momento mais difícil da vida da minha família, fomos atendidos de madrugada, com respeito e sem julgamentos. A condução do caso foi firme e técnica do início ao fim. Serei eternamente grato.",
  },
  {
    name: "Fernanda L.",
    area: "Benefício por Incapacidade",
    text: "Meu auxílio foi cortado mesmo eu sem condições de voltar a trabalhar. A doutora me preparou para a perícia, organizou meus laudos e conseguiu restabelecer o benefício. Atendimento humano e respostas no mesmo dia.",
  },
  {
    name: "Carlos E.",
    area: "Revisão de Benefício",
    text: "Descobri pela análise dela que eu recebia menos do que tinha direito havia anos. Todo o processo foi conduzido com transparência total sobre prazos e expectativas. Recomendo de olhos fechados.",
  },
  {
    name: "Patrícia M.",
    area: "BPC / LOAS",
    text: "Consegui o benefício do meu filho depois de duas negativas do INSS. A Dra. Samia tratou nosso caso com um cuidado que fez toda a diferença. Nunca fiquei sem resposta.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 8000);
    return () => clearInterval(t);
  }, [go]);

  const t = testimonials[index];

  return (
    <section id="depoimentos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 border-t border-paper/10 pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span className="text-paper/80">05</span> Depoimentos
            </span>
            <p
              className="mt-6 font-display text-[9rem] leading-[0.7] text-paper/15"
              aria-hidden
            >
              “
            </p>
          </Reveal>

          <div>
            <div className="min-h-[300px] md:min-h-[230px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                  <blockquote className="font-serif text-3xl leading-[1.2] text-paper md:text-[2.6rem]">
                    {t.text}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="h-px w-10 bg-paper/40" aria-hidden />
                    <span className="font-display text-lg uppercase tracking-wider text-paper">
                      {t.name}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted">
                      {t.area}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-paper/10 pt-6">
              <p className="font-serif text-lg italic text-paper/60">
                {String(index + 1).padStart(2, "0")}
                <span className="text-paper/30">
                  {" "}
                  / {String(testimonials.length).padStart(2, "0")}
                </span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Depoimento anterior"
                  className="btn-ghost h-11 w-11"
                >
                  <ChevronLeft size={18} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Próximo depoimento"
                  className="btn-ghost h-11 w-11"
                >
                  <ChevronRight size={18} aria-hidden />
                </button>
              </div>
            </div>
            <p className="mt-6 text-xs text-paper/35">
              Depoimentos ilustrativos. Identidades preservadas por sigilo
              profissional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
