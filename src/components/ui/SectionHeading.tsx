import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  /** largura máxima do parágrafo, em px (o original varia entre 400 e 600) */
  descriptionWidth?: number;
};

export function SectionHeading({
  title,
  description,
  children,
  className = "",
  descriptionWidth = 600,
}: Props) {
  return (
    <Reveal
      className={`flex flex-col items-center gap-[25px] text-center ${className}`}
    >
      <h2 className="max-w-[760px] font-serif text-display font-semibold text-gold">
        {title}
      </h2>
      {description ? (
        <p
          className="text-body font-medium text-espresso/70"
          style={{ maxWidth: descriptionWidth }}
        >
          {description}
        </p>
      ) : null}
      {children}
    </Reveal>
  );
}
