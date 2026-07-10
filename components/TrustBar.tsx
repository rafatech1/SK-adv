"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, UserCheck, Timer, ShieldCheck, Award } from "lucide-react";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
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
      // ease-out cubic
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      +{value}
      {suffix}
    </span>
  );
}

const stats = [
  {
    icon: Users,
    value: <Counter target={500} />,
    label: "Clientes Atendidos",
  },
  {
    icon: UserCheck,
    value: "100%",
    label: "Atendimento Personalizado",
  },
  {
    icon: Timer,
    value: "24h",
    label: "Resposta Rápida",
  },
  {
    icon: ShieldCheck,
    value: "Sempre",
    label: "Ética e Transparência",
  },
];

export default function TrustBar() {
  return (
    <section
      id="confianca"
      aria-label="Indicadores de confiança"
      className="relative border-y border-white/5 bg-graphite/60"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-5 py-14 md:px-8 lg:grid-cols-4 lg:py-16">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="flex flex-col items-center gap-2 p-4 text-center"
          >
            <span className="mb-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <s.icon size={22} strokeWidth={2} aria-hidden />
            </span>
            <span className="font-display text-3xl font-extrabold text-white md:text-4xl">
              {s.value}
            </span>
            <span className="text-sm text-white/55">{s.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/5 px-5 py-5 text-xs font-medium uppercase tracking-[0.18em] text-white/40"
      >
        <span className="inline-flex items-center gap-2">
          <Award size={14} className="text-accent" aria-hidden /> Registrada na
          OAB
        </span>
        <span className="inline-flex items-center gap-2">
          <ShieldCheck size={14} className="text-accent" aria-hidden /> Sigilo
          Profissional
        </span>
        <span className="inline-flex items-center gap-2">
          <UserCheck size={14} className="text-accent" aria-hidden />{" "}
          Conformidade LGPD
        </span>
      </motion.div>
    </section>
  );
}
