"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RatingBadge, Stars } from "@/components/ui/RatingBadge";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials, ui } from "@/lib/content";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const item = testimonials.items[active];

  return (
    <section
      id="testimonials"
      className="relative z-10 flex flex-col items-center gap-12 bg-cream px-[var(--gutter)] py-[clamp(4rem,2.5rem+4vw,6.25rem)]"
    >
      <div className="flex w-full max-w-[1375px] flex-col items-center gap-14">
        <Reveal className="flex flex-col items-center gap-[25px] text-center">
          <h2 className="font-serif text-display font-semibold text-gold">
            {testimonials.title}
          </h2>
          <p className="max-w-[600px] text-body font-medium text-espresso/70">
            {testimonials.description}
          </p>
          <RatingBadge avatars={testimonials.ratingAvatars} tone="light" />
        </Reveal>

        <Reveal delay={0.08} className="flex w-full flex-col items-center gap-10">
          {/* Cartão da citação */}
          <div className="w-full max-w-[760px] overflow-hidden rounded-3xl border border-gold/12 bg-white/50 p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-5 text-center"
              >
                <span className="relative block size-[100px] overflow-hidden rounded-3xl bg-white p-1">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    sizes="100px"
                    className="rounded-3xl object-cover"
                  />
                </span>

                <Stars className="text-gold" />

                <h3 className="max-w-[680px] font-serif text-heading font-semibold text-gold">
                  {item.title}
                </h3>
                <p className="max-w-[560px] text-small text-espresso/75">
                  {item.quote}
                </p>
                <p className="text-body font-medium text-gold">{item.name}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Seletor de avatares */}
          <div
            role="tablist"
            aria-label={ui.guestReviews}
            className="flex items-center gap-1 rounded-[15px] border border-gold/12 bg-cream/60 p-2"
          >
            {testimonials.items.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={t.name}
                onClick={() => setActive(i)}
                className="relative block size-12 shrink-0 overflow-hidden rounded-xl"
              >
                <motion.span
                  className="absolute inset-0 block"
                  animate={{ opacity: i === active ? 1 : 0.4, scale: i === active ? 1 : 0.94 }}
                  transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                >
                  <Image
                    src={t.avatar}
                    alt=""
                    fill
                    sizes="48px"
                    className="rounded-xl object-cover"
                  />
                </motion.span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
