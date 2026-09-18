"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featureIcons, type FeatureIconName } from "@/components/ui/Icons";
import { whyStay } from "@/lib/content";

type Card = { icon: FeatureIconName; title: string; body: string };

function FeatureCard({ card, delay }: { card: Card; delay: number }) {
  const Icon = featureIcons[card.icon];
  return (
    <Reveal
      delay={delay}
      className="flex min-h-[240px] flex-1 flex-col items-center justify-center gap-4 rounded-2xl bg-white/50 p-8 text-center transition-colors duration-500 hover:bg-white/80 lg:min-h-[285px]"
    >
      <Icon className="size-10 text-gold" />
      <h3 className="font-serif text-heading font-semibold text-gold">
        {card.title}
      </h3>
      <p className="max-w-[300px] text-body font-medium text-ink">{card.body}</p>
    </Reveal>
  );
}

export function WhyStay() {
  return (
    <section
      id="why"
      className="relative z-10 flex flex-col items-center gap-12 bg-cream px-[var(--gutter)] py-[clamp(4rem,2.5rem+4vw,6.25rem)]"
    >
      <SectionHeading
        title={whyStay.title}
        description={whyStay.description}
        descriptionWidth={530}
      />

      <div className="grid w-full max-w-[1375px] gap-3 md:grid-cols-2 lg:grid-cols-3">
        <div className="order-2 flex flex-col gap-3 md:order-1">
          {whyStay.left.map((c, i) => (
            <FeatureCard key={c.title} card={c} delay={i * 0.08} />
          ))}
        </div>

        <Reveal
          delay={0.1}
          className="order-1 aspect-[16/11] overflow-hidden md:order-3 md:col-span-2 lg:order-2 lg:col-span-1 lg:aspect-auto"
        >
          <div className="group relative size-full overflow-hidden">
            <Image
              src={whyStay.image.src}
              alt={whyStay.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 450px"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>

        <div className="order-3 flex flex-col gap-3 md:order-2">
          {whyStay.right.map((c, i) => (
            <FeatureCard key={c.title} card={c} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
