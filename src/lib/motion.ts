import type { Transition, Variants } from "framer-motion";

/**
 * Curvas extraídas do runtime da Framer no site de referência.
 * As animações de entrada usam molas com `duration` + `bounce`
 * (mesma parametrização usada pelo Framer Motion).
 *
 * Medição feita no site original:
 *   y: 40 -> 0 assenta em ~1s com overshoot de ~1.5%  => duration 1, bounce 0.2
 *   nav/hero: duration 2, bounce 0.2, delay 0.4
 */
export const spring: Transition = { type: "spring", duration: 1, bounce: 0.2 };
export const springSlow: Transition = { type: "spring", duration: 2, bounce: 0.2 };
export const springSnappy: Transition = { type: "spring", duration: 0.5, bounce: 0.15 };
export const easeOut: Transition = { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] };

/** Deslocamento vertical padrão das entradas por scroll no site original. */
export const REVEAL_Y = 40;

/** Margem de disparo: começa quando o bloco entra ~120px dentro da viewport. */
export const VIEWPORT = { once: true, margin: "0px 0px -120px 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y },
  show: { opacity: 1, y: 0, transition: spring },
};

/** Container com escalonamento entre filhos. */
export const staggerParent = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const wordFade: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: spring },
};
