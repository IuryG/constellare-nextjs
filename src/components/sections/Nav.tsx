"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogoMark } from "@/components/ui/Icons";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { navLinks, ui } from "@/lib/content";
import { spring, springSlow } from "@/lib/motion";

export function Nav() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      initial={reduced ? false : { opacity: 0.001, y: -85 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...springSlow, delay: 0.4 }}
      /* O `fixed` mora no cabeçalho de `page.tsx`, que agrupa este menu e o
         aviso de portfólio. Os 10px que eram `top` viraram recuo superior. */
      className="relative z-0 flex justify-center px-[var(--gutter)] pt-[10px]"
    >
      <nav
        aria-label={ui.mainNav}
        className="w-full max-w-[823px] rounded-[28px] bg-white backdrop-blur-[10px] lg:rounded-full"
      >
        {/* gap menor que o do original: os rótulos em pt-BR são mais longos e
            `justify-between` já espalha os blocos quando sobra espaço */}
        <div className="flex h-[60px] items-center justify-between gap-4 py-2 pl-4 pr-2">
          {/* Logo */}
          <a
            href="#hero"
            className="group flex shrink-0 items-center gap-[10px]"
            onClick={() => setOpen(false)}
          >
            <LogoMark className="size-6 text-gold transition-transform duration-500 group-hover:rotate-90" />
            <span className="text-[20px] font-medium leading-6 tracking-[-0.02em] text-gold">
              Constellare
            </span>
          </a>

          {/* Links — desktop */}
          <ul className="hidden items-center gap-3 lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative block px-3 py-1 text-nav font-semibold text-ink transition-colors duration-300 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <span className="hidden sm:flex">
              <PrimaryButton label={ui.bookStay} href="#rooms" />
            </span>

            {/* Botão hambúrguer — mobile */}
            <button
              type="button"
              aria-label={open ? ui.closeMenu : ui.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex size-11 items-center justify-center rounded-full bg-gold lg:hidden"
            >
              <span className="relative block h-[12px] w-[18px]">
                <motion.span
                  className="absolute left-0 block h-[2px] w-full rounded-full bg-cream"
                  animate={open ? { top: 5, rotate: 45 } : { top: 0, rotate: 0 }}
                  transition={spring}
                />
                <motion.span
                  className="absolute left-0 block h-[2px] w-full rounded-full bg-cream"
                  animate={open ? { top: 5, rotate: -45 } : { top: 10, rotate: 0 }}
                  transition={spring}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Painel do menu — mobile */}
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", duration: 0.55, bounce: 0.1 }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="flex flex-col gap-1 px-3 pb-4 pt-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...spring, duration: 0.6, delay: 0.05 + i * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center rounded-2xl px-3 text-body font-semibold text-ink transition-colors hover:bg-cream hover:text-gold"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
                <li className="px-3 pb-1 pt-3 sm:hidden">
                  <PrimaryButton
                    label={ui.bookStay}
                    href="#rooms"
                    onClick={() => setOpen(false)}
                  />
                </li>
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
