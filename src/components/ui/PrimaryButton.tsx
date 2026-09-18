"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "./Icons";
import { springSnappy } from "@/lib/motion";

type Props = {
  label: string;
  href?: string;
  className?: string;
  /** compacta o botão (usado no menu) */
  size?: "md" | "sm";
  onClick?: () => void;
};

/**
 * Botão-pílula dourado do site original.
 * No hover: o círculo creme se expande e preenche a pílula, o texto
 * troca por uma cópia escura deslizando para cima e a seta é substituída
 * por uma segunda seta que entra pela esquerda.
 */
export function PrimaryButton({ label, href = "#", className = "", size = "md", onClick }: Props) {
  const reduced = useReducedMotion();

  const height = size === "sm" ? "h-10" : "h-11";
  const circle = size === "sm" ? "size-8" : "size-9";
  const textSize = size === "sm" ? "text-[14px]" : "text-nav";

  const hover = reduced ? undefined : "hover";

  return (
    <motion.a
      href={href}
      onClick={onClick}
      initial="rest"
      animate="rest"
      whileHover={hover}
      whileFocus={hover}
      className={`group relative inline-flex ${height} shrink-0 items-center gap-3 overflow-hidden rounded-full bg-gold p-1 pr-5 font-sans font-semibold ${className}`}
    >
      {/* Filler: círculo creme que se expande no hover */}
      <motion.span
        aria-hidden
        className={`pointer-events-none absolute left-1 top-1 ${circle} rounded-full bg-cream`}
        variants={{ rest: { scale: 1 }, hover: { scale: 16 } }}
        transition={{ type: "spring", duration: 0.7, bounce: 0 }}
      />

      {/* Seta dupla dentro de uma máscara */}
      <span
        className={`relative z-10 flex ${circle} items-center justify-center overflow-hidden rounded-full`}
      >
        <span className="flex size-[18px] overflow-hidden">
          <motion.span
            className="flex shrink-0 gap-[10px] text-gold"
            variants={{ rest: { x: 0 }, hover: { x: -28 } }}
            transition={springSnappy}
          >
            <ArrowRight className="size-[18px] shrink-0" />
            <ArrowRight className="size-[18px] shrink-0" />
          </motion.span>
        </span>
      </span>

      {/* Texto duplo dentro de uma máscara */}
      {/* 19px em vez de 16px: em DM Sans o `ç` desce 0.27em, e a máscara
          cortava a cauda. A distância do deslize (15px de linha + 8px de
          intervalo = 23px) continua a mesma. */}
      <span className="relative z-10 flex h-[19px] flex-col overflow-hidden">
        <motion.span
          className="flex flex-col gap-2"
          variants={{ rest: { y: 0 }, hover: { y: -23 } }}
          transition={springSnappy}
        >
          <span className={`${textSize} leading-[15px] text-cream`}>{label}</span>
          <span className={`${textSize} leading-[15px] text-ink`} aria-hidden>
            {label}
          </span>
        </motion.span>
      </span>
    </motion.a>
  );
}
