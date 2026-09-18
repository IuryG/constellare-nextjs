"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { REVEAL_Y, VIEWPORT, spring } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** deslocamento vertical inicial (px). O site original usa 40. */
  y?: number;
  delay?: number;
  /** duração da mola em segundos (padrão 1, igual ao original) */
  duration?: number;
  /** quando false, apenas desliza sem alterar opacidade (como o badge do hero) */
  fade?: boolean;
  as?: "div" | "section" | "li" | "article" | "header" | "footer" | "span";
  once?: boolean;
};

/**
 * Entrada padrão do site: translateY(40) -> 0 com mola
 * `duration: 1, bounce: 0.2` disparada ao entrar na viewport.
 * Respeita `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  className,
  y = REVEAL_Y,
  delay = 0,
  duration = 1,
  fade = true,
  as = "div",
  once = true,
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  if (reduced) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: fade ? 0 : 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...VIEWPORT, once }}
      transition={{ ...spring, duration, delay }}
    >
      {children}
    </MotionTag>
  );
}

type AppearProps = Omit<RevealProps, "once"> & { delay?: number };

/**
 * Entrada no carregamento da página (sem depender de scroll).
 * Usada no menu e no hero, replicando os valores exportados pelo Framer.
 */
export function Appear({
  children,
  className,
  y = REVEAL_Y,
  delay = 0,
  duration = 1,
  fade = true,
  as = "div",
}: AppearProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  if (reduced) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: fade ? 0.001 : 1, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, duration, delay }}
    >
      {children}
    </MotionTag>
  );
}
