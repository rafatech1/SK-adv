"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ target, prefix = "" }: { target: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {value}
    </span>
  );
}

const stats = [
  { value: <Counter target={500} prefix="+" />, label: "Clientes atendidos" },
  { value: "100%", label: "Atendimento personalizado" },
  { value: "24h", label: "Resposta e plantão criminal" },
  { value: "LGPD", label: "Sigilo e proteção de dados" },
];

export default function TrustBar() {
  return (
    <section
      id="confianca"
      aria-label="Indicadores de confiança"
      className="relative border-y border-paper/10 bg-ink"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className={`flex flex-col gap-2 px-5 py-10 md:px-8 md:py-12 ${
              i % 2 === 1 ? "border-l border-paper/10" : ""
            } ${i === 2 ? "lg:border-l" : ""} ${i >= 2 ? "border-t border-paper/10 lg:border-t-0" : ""}`}
          >
            <span className="font-display text-5xl leading-none text-paper md:text-6xl">
              {s.value}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
