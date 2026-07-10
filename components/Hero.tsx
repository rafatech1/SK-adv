"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  CalendarCheck,
  MessageCircle,
  ChevronDown,
  UserCheck,
  ShieldCheck,
  Zap,
  Globe,
} from "lucide-react";
import { whatsappLink } from "@/lib/site";

const ease: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

const trustItems = [
  { icon: UserCheck, label: "Atendimento Personalizado" },
  { icon: ShieldCheck, label: "Ética e Transparência" },
  { icon: Zap, label: "Resposta Ágil" },
  { icon: Globe, label: "Atendimento Presencial e Online" },
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoBlocked, setVideoBlocked] = useState(false);

  // Mouse parallax — applied only to the ambient glow, never the text or video.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const glowX = useTransform(sx, [-1, 1], [-40, 40]);
  const glowY = useTransform(sy, [-1, 1], [-30, 30]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const tryPlay = video.play();
    if (tryPlay !== undefined) {
      tryPlay.catch(() => setVideoBlocked(true));
    }
  }, []);

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { innerWidth, innerHeight } = window;
    mx.set((e.clientX / innerWidth) * 2 - 1);
    my.set((e.clientY / innerHeight) * 2 - 1);
  }

  return (
    <section
      id="inicio"
      onMouseMove={onMouseMove}
      className="relative flex h-svh min-h-[640px] w-full items-center overflow-hidden"
    >
      {/* Video background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="absolute inset-0"
      >
        {videoBlocked ? (
          <div
            role="img"
            aria-label="Advogada Samia Karininy em seu escritório"
            className="h-full w-full bg-ink bg-[url('/hero-poster.jpg')] bg-cover bg-center"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/hero-poster.jpg"
            aria-hidden
            className="h-full w-full bg-ink object-cover object-center"
          >
            <source src="/hero-office.webm" type="video/webm" />
            <source src="/hero-office.mp4" type="video/mp4" />
          </video>
        )}
      </motion.div>

      {/* Readability gradient — subtle, preserves the real scene */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/30"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent"
      />

      {/* Soft orange glow following the mouse */}
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-accent/15 blur-[140px]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-accent"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Advocacia Previdenciária e Criminal
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Seu Direito Merece{" "}
            <span className="text-metallic">Uma Defesa Forte.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
          >
            Atendimento jurídico estratégico, transparente e personalizado para
            proteger seus direitos com segurança e agilidade.
          </motion.p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <motion.a
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.85, ease }}
              href="#contato"
              className="btn-metal inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold shadow-glow hover:scale-[1.03] active:scale-95"
            >
              <CalendarCheck size={20} aria-hidden />
              Agendar Consulta
            </motion.a>
            <motion.a
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.95, ease }}
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full glass px-8 py-4 text-base font-semibold text-white transition-all hover:border-accent/60 hover:bg-white/10 hover:scale-[1.03] active:scale-95"
            >
              <MessageCircle size={20} aria-hidden />
              Falar no WhatsApp
            </motion.a>
          </div>

          <ul className="mt-11 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {trustItems.map((item, i) => (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 1.15 + i * 0.12, ease }}
                className="flex items-center gap-3 text-sm font-medium text-white/80"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <item.icon size={15} strokeWidth={2.4} aria-hidden />
                </span>
                {item.label}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#confianca"
        aria-label="Rolar para a próxima seção"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-11 w-11 items-center justify-center rounded-full glass text-white/70"
        >
          <ChevronDown size={20} aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
