"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { InstagramIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { follow } from "@/lib/content";

/**
 * Deslocamento lateral das laterais antes da projeção 3D, em % da própria
 * largura. O site original projeta os centros a ±206px do eixo; com
 * perspective 1200px e translateZ(-300px) (fator 0.8), o deslocamento
 * real antes da projeção é ±257.5px = 90.35% de 285px.
 */
const SIDE_SHIFT = 90.35;
/** Mesma conta no eixo vertical: 15.6px de 448px. */
const SIDE_DROP = "3.5%";

function FollowImage({ src, alt }: { src: string; alt: string }) {
  const reduced = useReducedMotion();
  const hover = reduced ? undefined : "hover";

  return (
    <motion.a
      href="#follow"
      initial="rest"
      animate="rest"
      whileHover={hover}
      whileFocus={hover}
      className="group relative block size-full overflow-hidden rounded-[20px] bg-gold/10"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 40vw, 285px"
        className="object-cover"
      />
      <motion.span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center bg-espresso/35"
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.35 }}
      >
        <motion.span
          className="text-cream"
          variants={{ rest: { scale: 0 }, hover: { scale: 1 } }}
          transition={{ type: "spring", duration: 0.55, bounce: 0.3 }}
        >
          <InstagramIcon className="size-10" />
        </motion.span>
      </motion.span>
    </motion.a>
  );
}

export function Follow() {
  return (
    <section
      id="follow"
      className="relative z-10 flex flex-col items-center gap-14 overflow-hidden bg-cream px-[var(--gutter)] py-[clamp(4rem,2.5rem+4vw,6.25rem)]"
    >
      <Reveal className="flex flex-col items-center gap-[25px] px-5 text-center">
        <h2 className="max-w-[760px] font-serif text-display font-semibold text-gold">
          {follow.title}
        </h2>
        <p className="max-w-[400px] text-body font-medium text-espresso/70">
          {follow.description}
        </p>
      </Reveal>

      <Reveal delay={0.08} className="w-full">
        <div
          className="relative mx-auto flex w-full max-w-[900px] justify-center"
          style={{ perspective: "1200px" }}
        >
          {/* Lateral esquerda, inclinada em 3D */}
          <div
            className="absolute left-1/2 z-0 aspect-[285/448] w-[min(285px,34%)]"
            style={{
              top: SIDE_DROP,
              transform: `translateX(-50%) translateX(-${SIDE_SHIFT}%) translateZ(-300px) rotate(-10deg) rotateY(40deg)`,
            }}
          >
            <FollowImage src={follow.images[0].src} alt={follow.images[0].alt} />
          </div>

          {/* Lateral direita */}
          <div
            className="absolute left-1/2 z-0 aspect-[285/448] w-[min(285px,34%)]"
            style={{
              top: SIDE_DROP,
              transform: `translateX(-50%) translateX(${SIDE_SHIFT}%) translateZ(-300px) rotate(10deg) rotateY(-40deg)`,
            }}
          >
            <FollowImage src={follow.images[2].src} alt={follow.images[2].alt} />
          </div>

          {/* Central, em fluxo — define a altura do palco */}
          <div className="relative z-10 aspect-[285/448] w-[min(285px,34%)]">
            <FollowImage src={follow.images[1].src} alt={follow.images[1].alt} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
