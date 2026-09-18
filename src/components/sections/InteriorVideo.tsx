"use client";

import { Fragment, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PauseIcon, PlayIcon } from "@/components/ui/Icons";
import { interiorVideo, ui } from "@/lib/content";
import { VIEWPORT, spring, staggerParent, wordFade } from "@/lib/motion";

export function InteriorVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const words = interiorVideo.headline.split(" ");

  return (
    <section className="relative z-10 flex flex-col items-center bg-cream px-[var(--gutter)] py-[clamp(4rem,2.5rem+4vw,6.25rem)]">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={spring}
        className="relative aspect-[1150/647] w-full max-w-[1150px] overflow-hidden rounded-[clamp(1rem,0.5rem+2vw,2rem)] bg-espresso"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          src="/video/interior.mp4"
          poster="/video/interior-poster.png"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-gold/10" />
        <div className="pointer-events-none absolute inset-0 bg-black/20" />

        <motion.h2
          variants={staggerParent(0.055)}
          initial={reduced ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="absolute inset-0 flex items-center justify-center px-6 text-center"
        >
          <span className="block max-w-[800px] font-serif text-display font-semibold text-chalk">
            {words.map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                <motion.span variants={wordFade} className="inline-block">
                  {word}
                </motion.span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        </motion.h2>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? ui.pauseVideo : ui.playVideo}
          className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/50 text-gold backdrop-blur-sm transition-colors duration-300 hover:bg-white/80"
        >
          {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
        </button>
      </motion.div>
    </section>
  );
}
