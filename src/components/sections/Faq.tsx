"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Chevron } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/lib/content";
import { spring } from "@/lib/motion";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative z-10 flex flex-col items-center bg-cream px-[var(--gutter)] pb-[clamp(3.5rem,2.5rem+2vw,4.5rem)] pt-[clamp(3.5rem,2.5rem+2vw,4.4rem)]"
    >
      <div className="flex w-full max-w-[1120px] flex-col items-center gap-9">
        <SectionHeading title={faq.title} description={faq.description} />

        <Reveal delay={0.06} className="w-full">
          <div className="mx-auto flex w-full max-w-[600px] flex-col gap-1 rounded-[20px] bg-white p-1">
            {faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="overflow-hidden rounded-[18px] bg-cream">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex min-h-11 w-full items-center justify-between gap-4 p-4 text-left"
                    >
                      <span className="text-body font-medium text-ink">
                        {item.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={spring}
                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold text-cream"
                      >
                        <Chevron className="size-4" />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: "spring", duration: 0.55, bounce: 0.05 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-small text-espresso/70">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
