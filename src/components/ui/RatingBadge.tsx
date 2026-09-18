import Image from "next/image";
import { Star } from "./Icons";

export function Stars({ className = "", size = 20 }: { className?: string; size?: number }) {
  return (
    <div className={`flex items-center gap-[2px] ${className}`} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} style={{ width: size, height: size }} />
      ))}
    </div>
  );
}

type Props = {
  avatars: readonly string[];
  score?: string;
  label?: string;
  /** `dark` = pílula translúcida escura do hero; `light` = pílula creme da seção de depoimentos */
  tone?: "dark" | "light";
  className?: string;
};

export function RatingBadge({
  avatars,
  score = "4.9",
  label = "Excellent",
  tone = "dark",
  className = "",
}: Props) {
  const dark = tone === "dark";

  return (
    <div
      className={`flex shrink-0 items-center gap-2 rounded-[14px] py-1 pl-1 pr-5 ${
        dark
          ? "bg-[rgba(34,34,34,0.8)] backdrop-blur-[6px]"
          : "border border-gold/12 bg-cream/50"
      } ${className}`}
    >
      <div className="flex items-center">
        {avatars.map((src, i) => (
          <span
            key={src}
            className={`relative block size-[50px] overflow-hidden rounded-[10px] border-2 ${
              dark ? "border-cream/90" : "border-white"
            }`}
            style={{ marginLeft: i === 0 ? 0 : -14, zIndex: avatars.length - i }}
          >
            <Image src={src} alt="" fill sizes="50px" className="object-cover" />
          </span>
        ))}
      </div>

      <div className="flex items-center gap-[6px] pl-1">
        <span
          className={`font-serif text-[clamp(2rem,1.6rem+1.2vw,3rem)] font-semibold leading-none ${
            dark ? "text-cream" : "text-gold"
          }`}
        >
          {score}
        </span>
        <span className="flex flex-col gap-[2px]">
          <span
            className={`text-nav font-medium ${dark ? "text-white" : "text-gold"}`}
          >
            {label}
          </span>
          <Stars
            size={18}
            className={dark ? "text-cream" : "text-gold"}
          />
        </span>
      </div>
    </div>
  );
}
