"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { VIEWPORT } from "@/lib/motion";

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** amplitude do parallax vertical em px (o original usa ~±20) */
  amplitude?: number;
  /** atraso da cortina dourada de revelação */
  delay?: number;
  sizes?: string;
  priority?: boolean;
};

/**
 * Moldura de imagem com parallax vertical suave e "cortina" dourada
 * que se dissolve quando a imagem entra na tela — como nas
 * Center Image Wrappers do site original.
 */
export function ParallaxFrame({
  src,
  alt,
  className = "",
  amplitude = 20,
  delay = 0,
  sizes = "(max-width: 768px) 90vw, 450px",
  priority = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-amplitude, amplitude]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-2xl bg-gold/10 ${className}`}
    >
      <motion.div
        style={reduced ? undefined : { y }}
        className="absolute inset-x-0 -top-[6%] h-[112%]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute inset-0 bg-gold"
        initial={reduced ? false : { opacity: 1 }}
        whileInView={{ opacity: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
