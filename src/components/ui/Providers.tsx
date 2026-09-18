"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * `reducedMotion="user"` faz o Framer Motion desligar automaticamente as
 * animações de transformação quando o sistema pede menos movimento,
 * complementando as verificações explícitas de `useReducedMotion`
 * feitas em cada seção.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
