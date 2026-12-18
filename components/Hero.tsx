"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import JusticeFigure from "./JusticeFigure";
import ProgressiveBlur from "./ProgressiveBlur";
import { site, whatsappLink } from "@/lib/site";

const ease: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

const giant =
  "font-display text-[19vw] leading-[0.86] tracking-tight text-paper uppercase sm:text-[16vw] lg:text-[clamp(3.5rem,7.6vw,8.5rem)]";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // On scroll: the statue drifts up and dissolves into haze, the portrait
  // keeps rising out of it, the giant words part slightly.
  const statueY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const statueBlur = useTransform(scrollYProgress, [0, 0.7], [0, 14]);
  const statueFilter = useTransform(statueBlur, (b) => `blur(${b}px)`);
  const statueOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const cutout = site.portraitCutout;
  const showPortrait = site.heroPortrait;
  const statueImage = showPortrait ? null : site.statueImage;

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative flex min-h-svh w-full flex-col overflow-hidden pt-24"
    >
      {statueImage ? (
        /* Lady Justice as a photographed statue, with a warm glow behind */
        <motion.div
          style={{ y: statueY, opacity: statueOpacity }}
          className="pointer-events-none absolute left-1/2 top-20 h-[54svh] -translate-x-1/2 lg:top-24 lg:h-[calc(100svh_-_96px)]"
        >
          <div
            aria-hidden
            className="absolute left-1/2 top-[30%] h-[70%] w-[160%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(198_161_91/0.22),transparent)] blur-2xl"
          />
          <motion.div style={{ filter: statueFilter }} className="h-full">
            <motion.div
              initial={{ opacity: 0, filter: "blur(40px)", scale: 1.06 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              transition={{ duration: 2.2, ease }}
              className="relative aspect-[746/1281] h-full [mask-image:linear-gradient(black_45%,transparent_78%)] lg:[mask-image:linear-gradient(black_78%,transparent_100%)]"
            >
              <Image
                src={statueImage}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 460px, 340px"
                className="object-contain object-bottom"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      ) : (
        /* Lady Justice drawn: starts as a blurred glow and comes into focus */
        <motion.div
          style={{ y: statueY, opacity: statueOpacity }}
          className={`pointer-events-none absolute left-1/2 top-20 w-[135%] max-w-[1000px] -translate-x-1/2 sm:w-[110%] lg:top-24 ${
            showPortrait
              ? "lg:w-[min(72%,calc((100svh_-_560px)_*_3.2))]"
              : "lg:w-[min(70%,calc((100svh_-_140px)_*_1.25))]"
          }`}
        >
          <motion.div style={{ filter: statueFilter }}>
            <motion.div
              initial={{ opacity: 0, filter: "blur(40px)", scale: 1.06 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              transition={{ duration: 2.2, ease }}
            >
              <JusticeFigure
                className={`h-auto w-full ${
                  showPortrait
                    ? ""
                    : "[mask-image:linear-gradient(black_50%,transparent_72%)] lg:[mask-image:none]"
                }`}
                glow={!!cutout}
                full={!showPortrait}
              />
            </motion.div>
          </motion.div>
          {/* The body frosts downward into grain — anchored to the statue,
              starting below the sword hilt and the scale pans */}
          <ProgressiveBlur
            className={`absolute inset-x-0 -bottom-[20%] ${showPortrait ? "top-[50%]" : "top-[84%]"}`}
            maxBlur={48}
            grain={0}
          />
        </motion.div>
      )}

      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1400px] px-5 pb-10 md:px-8 md:pb-14">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
          {/* Left: name + giant word + copy */}
          <motion.div
            style={{ x: leftX }}
            className="order-2 flex flex-col lg:order-1 lg:items-end lg:text-right"
          >
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 1.1, ease }}
              className="font-serif text-2xl italic text-gold md:text-3xl"
            >
              Dra. {site.lawyer}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 1.2, ease }}
              className={giant}
            >
              Advogada
              <span className="sr-only"> previdenciária e criminal</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.6 }}
              className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60 md:text-[15px]"
            >
              Aposentadorias, benefícios do INSS e defesa criminal. Do primeiro
              contato à sentença, quem atende é a própria advogada.
            </motion.p>
          </motion.div>

          {/* Center: portrait emerging from the statue — or, without the
              portrait, an empty gap that leaves the statue's body clear */}
          {showPortrait ? (
            <motion.div
              style={{ y: portraitY }}
              className="relative z-10 order-1 mx-auto -mb-10 mt-48 w-[280px] sm:mt-64 sm:w-[340px] md:-mb-14 lg:order-2 lg:mt-0 lg:w-[360px]"
            >
              <motion.div
                initial={{ opacity: 0, y: 80, filter: "blur(16px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.6, delay: 0.7, ease }}
              >
                {cutout ? (
                  <div className="relative aspect-[4/5] [mask-image:linear-gradient(to_bottom,black_70%,transparent_98%)]">
                    <Image
                      src={cutout}
                      alt={`${site.lawyer}, advogada previdenciária e criminal`}
                      fill
                      priority
                      quality={90}
                      sizes="(min-width: 1024px) 360px, 340px"
                      className="object-contain object-bottom grayscale contrast-[1.08]"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[4/5] overflow-hidden [mask-image:radial-gradient(closest-side,black_58%,transparent_100%)]">
                    <Image
                      src="/advogada-retrato.jpg"
                      alt={`${site.lawyer}, advogada previdenciária e criminal`}
                      fill
                      priority
                      quality={90}
                      sizes="(min-width: 1024px) 360px, 340px"
                      className="object-cover object-[50%_8%] grayscale contrast-[1.08]"
                    />
                  </div>
                )}
              </motion.div>
            </motion.div>
          ) : (
            <div
              aria-hidden
              className={`order-1 h-[58vw] sm:h-[48vw] lg:order-2 lg:h-auto ${statueImage ? "lg:w-[calc((100svh_-_96px)_*_0.44)]" : "lg:w-[min(21vw,calc((100svh_-_140px)_*_0.375))]"}`}
            />
          )}

          {/* Right: credentials + giant word + CTA */}
          <motion.div style={{ x: rightX }} className="order-3 flex flex-col">
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 1.1, ease }}
              className="font-serif text-2xl italic text-paper/85 md:text-3xl"
            >
              {site.oab} · Previdenciário
            </motion.p>
            <motion.p
              aria-hidden
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 1.3, ease }}
              className={giant}
            >
              Criminal
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.7, ease }}
              className="mt-6 flex flex-wrap items-center gap-5"
            >
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-6 py-3.5 text-sm"
              >
                Falar com a advogada
                <ChevronRight size={16} aria-hidden />
              </a>
              <p className="max-w-[10rem] text-xs leading-snug text-paper/50">
                Urgências criminais e flagrantes, 24 horas
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
