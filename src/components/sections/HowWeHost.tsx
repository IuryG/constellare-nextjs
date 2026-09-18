"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howWeHost } from "@/lib/content";
import { spring } from "@/lib/motion";

const DURATION = 6; // segundos por item

export function HowWeHost() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || paused || reduced) return;
    const id = window.setTimeout(
      () => setActive((i) => (i + 1) % howWeHost.points.length),
      DURATION * 1000,
    );
    return () => window.clearTimeout(id);
  }, [active, inView, paused, reduced]);

  const point = howWeHost.points[active];

  return (
    <section
      id="host"
      className="relative z-10 flex flex-col items-center gap-12 bg-cream px-[var(--gutter)] py-[clamp(4rem,2.5rem+4vw,6.25rem)]"
    >
      <div className="flex w-full max-w-[1230px] flex-col items-center gap-14">
        <SectionHeading title={howWeHost.title} description={howWeHost.description} />

        <Reveal
          className="w-full"
          delay={0.05}
        >
          <div
            ref={ref}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="flex w-full flex-col items-center gap-10 lg:flex-row lg:gap-16"
          >
            {/* Lista de tópicos */}
            <ul className="order-2 flex w-full flex-col gap-6 lg:order-1 lg:flex-1">
              {howWeHost.points.map((p, i) => {
                const isActive = i === active;
                return (
                  <li key={p.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-current={isActive}
                      className="flex w-full flex-col gap-6 text-left"
                    >
                      <motion.h3
                        animate={{ opacity: isActive ? 1 : 0.55 }}
                        transition={spring}
                        className={`font-serif text-heading font-semibold transition-colors duration-500 ${
                          isActive ? "text-gold" : "text-ink"
                        }`}
                      >
                        {p.title}
                      </motion.h3>

                      <span className="relative block h-px w-full overflow-hidden bg-gold/12">
                        {isActive ? (
                          <motion.span
                            key={`${active}-${paused}`}
                            className="absolute inset-y-0 left-0 block bg-gold"
                            initial={{ width: reduced ? "100%" : 0 }}
                            animate={{ width: "100%" }}
                            transition={{
                              duration: reduced || paused ? 0 : DURATION,
                              ease: "linear",
                            }}
                          />
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Imagem com legenda */}
            <div className="relative order-1 aspect-[583/521] w-full overflow-hidden rounded-[32px] bg-gold/10 lg:order-2 lg:flex-1">
              <AnimatePresence initial={false}>
                <motion.div
                  key={point.image}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={point.image}
                    alt={point.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 583px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-3 bottom-3">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={point.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[20px] bg-shell/95 p-5 text-small font-medium text-espresso/70 backdrop-blur-sm sm:p-6"
                  >
                    {point.body}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
