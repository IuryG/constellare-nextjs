"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { rooms, ui } from "@/lib/content";
import { springSnappy } from "@/lib/motion";

type Room = (typeof rooms.items)[number];

function RoomCard({ room, delay }: { room: Room; delay: number }) {
  const reduced = useReducedMotion();
  const hover = reduced ? undefined : "hover";

  return (
    <Reveal delay={delay}>
      <motion.a
        href="#rooms"
        initial="rest"
        animate="rest"
        whileHover={hover}
        whileFocus={hover}
        className="group flex flex-col gap-1"
      >
        {/* Cabeçalho: nome + tarifa */}
        <div className="flex min-h-[54px] items-center justify-between gap-4 rounded-[18px] bg-white py-1 pl-6 pr-1">
          <span className="flex h-[26px] flex-col overflow-hidden">
            <motion.span
              className="flex flex-col"
              variants={{ rest: { y: 0 }, hover: { y: -26 } }}
              transition={springSnappy}
            >
              <span className="font-serif text-card font-semibold leading-[26px] text-gold">
                {room.name}
              </span>
              <span
                aria-hidden
                className="font-serif text-card font-semibold leading-[26px] text-gold"
              >
                {room.name}
              </span>
            </motion.span>
          </span>

          <span className="flex shrink-0 items-center gap-[10px] rounded-[15px] bg-gold px-3 py-1">
            <span className="flex flex-col text-[12px] font-medium leading-[14px] text-cream">
              {ui.perNight.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
            <span className="font-sans text-[clamp(1.5rem,1.3rem+0.6vw,2rem)] font-semibold leading-none tracking-[-0.03em] text-cream">
              {room.price}
            </span>
          </span>
        </div>

        {/* Imagem */}
        <div className="relative aspect-[667/480] overflow-hidden rounded-[18px] bg-gold/10">
          <motion.div
            className="absolute inset-0"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
            transition={{ type: "spring", duration: 0.9, bounce: 0 }}
          >
            <Image
              src={room.image}
              alt={room.alt}
              fill
              sizes="(max-width: 900px) 92vw, 667px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </motion.a>
    </Reveal>
  );
}

export function Rooms() {
  return (
    <section
      id="rooms"
      className="relative z-10 flex flex-col items-center bg-cream px-[var(--gutter)] py-[clamp(4rem,2.5rem+4vw,6.25rem)]"
    >
      <div className="flex w-full max-w-[1350px] flex-col gap-[clamp(3rem,1.5rem+4vw,5.625rem)]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row">
          <Reveal className="flex flex-col gap-2">
            <h2 className="font-serif text-title font-semibold text-gold">
              {rooms.eyebrow}
            </h2>
            <p className="text-body font-medium text-gold">{rooms.title}</p>
          </Reveal>

          <Reveal delay={0.08} className="max-w-[340px] pt-2">
            <p className="text-body font-medium text-ink">{rooms.description}</p>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {rooms.items.map((room, i) => (
            <RoomCard key={room.name} room={room} delay={(i % 2) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
