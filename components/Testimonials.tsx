"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SectionHeading } from "./Reveal";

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
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [go]);

  const t = testimonials[index];

  return (
    <section id="depoimentos" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[160px]"
      />
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Depoimentos"
          title="O que dizem nossos clientes"
        />

        <div className="relative">
          <Quote
            aria-hidden
            size={72}
            className="absolute -top-8 left-0 text-accent/15"
          />
          <div className="glass relative min-h-[300px] overflow-hidden rounded-3xl p-8 shadow-premium md:min-h-[260px] md:p-12">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <div
                  className="mb-5 flex gap-1"
                  role="img"
                  aria-label="Avaliação de 5 estrelas"
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={18}
                      className="fill-accent text-accent"
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote className="text-lg leading-relaxed text-white/85 md:text-xl">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 font-display font-bold text-accent">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">
                      {t.name}
                    </span>
                    <span className="block text-sm text-white/50">
                      {t.area}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ver depoimento ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-accent" : "w-2 bg-white/20"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Depoimento anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-white/70 transition-all hover:border-accent/50 hover:text-accent"
              >
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Próximo depoimento"
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-white/70 transition-all hover:border-accent/50 hover:text-accent"
              >
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-white/35">
          Depoimentos ilustrativos. Identidades preservadas por sigilo
          profissional.
        </p>
      </div>
    </section>
  );
}
