import type { SVGProps } from "react";

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 256 256" fill="none" aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M100 136c11.046 0 20 8.954 20 20v100h-20C44.772 256 0 211.228 0 156v-20zm156 120H136V156c0-11.046 8.954-20 20-20h100zM120 100c0 11.046-8.954 20-20 20H0v-20C0 44.772 44.772 0 100 0h20zM156 0c55.228 0 100 44.772 100 100v20H156c-11.046 0-20-8.954-20-20V0z"
      />
    </svg>
  );
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path
        d="M3.5 9h11m0 0-4.4-4.4M14.5 9l-4.4 4.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Chevron(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 17.27 6.18 21l1.64-6.81L2.5 9.64l6.96-.59L12 2.5l2.54 6.55 6.96.59-5.32 4.55L17.82 21z" />
    </svg>
  );
}

export function PlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden {...props}>
      <path d="M4.5 2.8 13 8l-8.5 5.2z" />
    </svg>
  );
}

export function PauseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden {...props}>
      <rect x="3.5" y="2.8" width="3.2" height="10.4" rx="1" />
      <rect x="9.3" y="2.8" width="3.2" height="10.4" rx="1" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <rect
        x="2.6"
        y="2.6"
        width="18.8"
        height="18.8"
        rx="5.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" />
    </svg>
  );
}

/* ---- ícones das features (extraídos do site de referência) ---- */

function CalendarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden {...props}>
      <path d="M24.507 17.564a5.493 5.493 0 1 0 0 10.985 5.493 5.493 0 0 0 0-10.985m2.432 5.259-2.682 2.16a.9.9 0 0 1-1.272-.146l-1.054-1.344a.901.901 0 0 1 1.416-1.112l.491.627 1.972-1.589a.9.9 0 1 1 1.129 1.404" />
      <path d="M17.514 23.058a7 7 0 0 1 6.993-6.993c1.281 0 2.479.352 3.513.956V8.02a4.11 4.11 0 0 0-4.11-4.11h-2.16v-.46c0-.5-.41-.9-.9-.9-.5 0-.9.4-.9.9v.46H9.18v-.46c0-.5-.4-.9-.9-.9s-.9.4-.9.9v.46H5.21A4.11 4.11 0 0 0 1.1 8.02v14.74a4.11 4.11 0 0 0 4.11 4.11h13.442a6.95 6.95 0 0 1-1.138-3.812m3.517-10.814a1.039 1.039 0 1 1 0 2.078 1.039 1.039 0 0 1 0-2.078M8.094 19.983a1.039 1.039 0 1 1 0-2.078 1.039 1.039 0 0 1 0 2.078m0-5.661a1.039 1.039 0 1 1 0-2.078 1.039 1.039 0 0 1 0 2.078m6.469 5.661a1.039 1.039 0 1 1 0-2.078 1.039 1.039 0 0 1 0 2.078m0-5.661a1.039 1.039 0 1 1 0-2.078 1.039 1.039 0 0 1 0 2.078" />
    </svg>
  );
}

function BedIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 50 50" fill="currentColor" aria-hidden {...props}>
      <path d="M4.944 27.833V12.208a1.958 1.958 0 1 0-3.917 0v25.584a1.958 1.958 0 1 0 3.917 0v-3.67l40.113-.093v3.668a1.958 1.958 0 1 0 3.916 0V27.74z" />
      <path d="M48.973 26.156h-29.77V18.78a3.875 3.875 0 0 1 3.874-3.875H41.15a7.823 7.823 0 0 1 7.823 7.823z" />
      <circle cx="12.234" cy="20.531" r="4.781" />
    </svg>
  );
}

function BellIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 609.806 609.806" fill="currentColor" aria-hidden {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 542.548c0 9.906 8.03 17.935 17.935 17.935H591.87c9.905 0 17.935-8.03 17.935-17.935 0-74.931-27.654-107.613-98.645-107.613H98.645C27.654 434.935 0 467.617 0 542.548m322.838-403.16c157.219 6.888 251.097 104.726 251.097 241.741 0 9.906-8.03 17.935-17.935 17.935H53.806c-9.905 0-17.935-8.03-17.935-17.935 0-137.015 93.877-234.853 251.097-241.741V85.193h-44.831c-4.988 0-8.975-4.053-8.975-9.052V58.374c0-5.076 4.019-9.052 8.975-9.052H367.67c4.988 0 8.975 4.053 8.975 9.052v17.767c0 5.076-4.019 9.052-8.975 9.052h-44.831z"
      />
    </svg>
  );
}

function PinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden {...props}>
      <path d="M42.254 6.4A20.45 20.45 0 0 0 32 4a20.4 20.4 0 0 0-10.509 2.544 20.42 20.42 0 0 0-10.064 17.878c.243 8.147 5.435 15.665 10.053 22.207A157 157 0 0 0 32 60c6.513-7.378 12.762-15.47 17.26-24.244 1.889-3.686 3.319-7.392 3.319-11.5A20.54 20.54 0 0 0 42.254 6.4M32 41.5a16.75 16.75 0 1 1 16.75-16.75A16.75 16.75 0 0 1 32 41.5" />
      <path d="M29 27v-4.9s10.3-1.146 12.961 4.323a.414.414 0 0 1-.4.577z" />
      <circle cx="26" cy="24.025" r="2" />
      <path d="M21.5 17a1.5 1.5 0 0 1 1.5 1.5v13.451h-3V18.5a1.5 1.5 0 0 1 1.5-1.5m21 6a1.5 1.5 0 0 1 1.5 1.5V32h-3v-7.5a1.5 1.5 0 0 1 1.5-1.5M23 29.984V27h18v2.984z" />
    </svg>
  );
}

export const featureIcons = {
  calendar: CalendarIcon,
  bed: BedIcon,
  bell: BellIcon,
  pin: PinIcon,
};

export type FeatureIconName = keyof typeof featureIcons;
