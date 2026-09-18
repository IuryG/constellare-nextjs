"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { RatingBadge } from "@/components/ui/RatingBadge";
import { hero } from "@/lib/content";
import { spring, springSlow } from "@/lib/motion";

/**
 * Hero fixo (sticky): permanece no topo enquanto o restante da página
 * desliza por cima. Enquanto isso ele sobe a 1/10 da velocidade do scroll
 * e some gradualmente — comportamento medido no site original
 * (translateY = -scrollY/10, opacity 1 -> 0 entre 0.5x e 2x a altura da tela).
 */
export function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, (v) => (reduced ? 0 : -v / 10));
  const opacity = useTransform(scrollY, [0, 450, 1800], [1, 1, 0]);

  return (
    <motion.section
      id="hero"
      style={reduced ? undefined : { y, opacity }}
      className="sticky top-0 z-0 flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden"
    >
      <video
        className="absolute inset-0 size-full object-cover"
        src="/video/hero.mp4"
        poster="/video/hero-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
      />
      {/* Véu discreto apenas para manter o texto legível sobre o vídeo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

      <div className="relative flex size-full flex-col justify-end p-6">
        <div className="flex w-full flex-col items-center gap-8">
          {/* Selo de avaliação + parágrafo, alinhados à direita */}
          <div className="flex w-full flex-col items-start gap-[25px] sm:items-end">
            <motion.div
              initial={reduced ? false : { y: 40 }}
              animate={{ y: 0 }}
              transition={spring}
            >
              <RatingBadge
                avatars={hero.ratingAvatars}
                score={hero.rating}
                label={hero.ratingLabel}
                tone="dark"
              />
            </motion.div>

            <motion.p
              initial={reduced ? false : { y: 40 }}
              animate={{ y: 0 }}
              transition={spring}
              className="max-w-[450px] text-body font-medium text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.45)] sm:text-right"
            >
              {hero.paragraph}
            </motion.p>
          </div>

          {/* Marca d'água tipográfica que preenche a largura */}
          <div className="wordmark-wrap">
            <motion.h1
              initial={reduced ? false : { opacity: 0.001, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springSlow, delay: 0.4 }}
              className="wordmark text-cream drop-shadow-[0_2px_30px_rgba(0,0,0,0.35)]"
            >
              {hero.wordmark}
            </motion.h1>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
