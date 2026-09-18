"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { articles } from "@/lib/content";

type Article = (typeof articles.items)[number];

function ArticleCard({ article, delay }: { article: Article; delay: number }) {
  const reduced = useReducedMotion();
  const hover = reduced ? undefined : "hover";

  return (
    <Reveal delay={delay}>
      <motion.a
        href="#articles"
        initial="rest"
        animate="rest"
        whileHover={hover}
        whileFocus={hover}
        className="group flex h-full flex-col gap-4 rounded-[37px] bg-white/50 p-1 transition-colors duration-500 hover:bg-white/80"
      >
        <div className="relative aspect-[412/294] overflow-hidden rounded-[32px] bg-gold/10">
          <motion.div
            className="absolute inset-0"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.07 } }}
            transition={{ type: "spring", duration: 0.9, bounce: 0 }}
          >
            <Image
              src={article.image}
              alt=""
              fill
              sizes="(max-width: 900px) 92vw, 412px"
              className="object-cover"
            />
          </motion.div>
        </div>

        <div className="flex flex-col gap-2 pb-3 pl-3 pr-3">
          <p className="text-small font-medium text-ink/70">{article.date}</p>
          <h3 className="font-serif text-card font-semibold text-gold transition-transform duration-500 group-hover:-translate-y-[2px]">
            {article.title}
          </h3>
        </div>
      </motion.a>
    </Reveal>
  );
}

export function Articles() {
  return (
    <section
      id="articles"
      className="relative z-10 flex flex-col items-center bg-cream px-[clamp(1rem,0.4rem+1.8vw,1.875rem)] py-[clamp(4.5rem,3rem+4vw,7.5rem)]"
    >
      <div className="flex w-full max-w-[1300px] flex-col items-center gap-[clamp(3rem,2rem+3vw,5rem)]">
        <SectionHeading title={articles.title} description={articles.description}>
          <PrimaryButton label={articles.cta} href="#articles" />
        </SectionHeading>

        <div className="grid w-full gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.items.map((a, i) => (
            <ArticleCard key={a.title} article={a} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
