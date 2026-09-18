"use client";

import { Appear, Reveal } from "@/components/ui/Reveal";
import { footer } from "@/lib/content";

/**
 * Medidas tiradas do rodapé original a 1440px:
 * container `padding: 56px 25px 25px`, `gap: 56px`;
 * colunas em `auto auto auto 1fr` com 100px de espaço e o bloco Reception
 * (400px) encostado à direita; rótulos DM Sans 500 15px/15px em branco a 60%,
 * links 20px/18px em branco e textos de recepção 18px/28.8px a 65%.
 */

/**
 * Alvo de toque de 44px no mobile sem alterar o ritmo de 30px no desktop.
 * A entrelinha de 26px fica acima do mínimo de 24px que o `Á` (0.95em) e o
 * `ç` (0.27em) do DM Sans exigem a 20px, caso um link quebre em duas linhas.
 */
const linkClass =
  "flex min-h-11 items-center text-[20px] font-medium leading-[26px] tracking-[-0.02em] text-white transition-opacity duration-300 hover:opacity-70 sm:min-h-0";

export function Footer() {
  return (
    <footer className="relative z-10 flex w-full flex-col items-center overflow-hidden bg-gold px-[clamp(1rem,0.4rem+1.8vw,1.5625rem)] pb-[25px] pt-14">
      <div className="flex w-full flex-col gap-14">
        <div className="grid gap-10 sm:grid-cols-2 wide:grid-cols-[auto_auto_auto_1fr] wide:gap-x-[100px]">
          {footer.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.06} className="flex flex-col gap-4">
              <p className="text-[15px] font-medium leading-[15px] tracking-[-0.02em] text-white/60">
                {col.title}
              </p>
              <ul className="flex flex-col sm:gap-1">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#hero" className={linkClass}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal
            delay={0.18}
            className="flex flex-col gap-[10px] wide:w-[400px] wide:justify-self-end"
          >
            <p className="text-[15px] font-medium leading-[15px] tracking-[-0.02em] text-white/60">
              {footer.reception.title}
            </p>

            <div className="flex flex-col">
              {footer.reception.lines.map((line) => (
                <p
                  key={line}
                  className="text-body font-medium leading-[1.6] text-white/65"
                >
                  {line}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-[3px] pt-[10px]">
              <p className="text-body font-medium leading-[1.6] text-white/65">
                {footer.reception.address}
              </p>
              <a
                href={`tel:${footer.reception.phone.replace(/\s/g, "")}`}
                className="flex min-h-11 items-center text-body font-medium leading-[1.6] text-white/65 transition-opacity duration-300 hover:opacity-80 sm:min-h-0"
              >
                {footer.reception.phone}
              </a>
              <a
                href={`mailto:${footer.reception.email}`}
                className="flex min-h-11 items-center text-body font-medium leading-[1.6] text-white/65 transition-opacity duration-300 hover:opacity-80 sm:min-h-0"
              >
                {footer.reception.email}
              </a>
            </div>

            <p className="pt-[10px] text-body font-medium leading-[1.6] text-white/70">
              {footer.copyright}
            </p>
          </Reveal>
        </div>

        {/* Assinatura tipográfica.
            No original ela entra no carregamento da página (opacity 0.001→1,
            y 36→0, delay 0.1), não na rolagem — por isso `Appear` e não `Reveal`. */}
        <Appear y={36} delay={0.1} duration={1.4} className="wordmark-wrap">
          <p className="wordmark-caps uppercase text-cream">{footer.wordmark}</p>
        </Appear>
      </div>
    </footer>
  );
}
