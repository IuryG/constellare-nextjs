import type { Metadata, Viewport } from "next";
import { Crimson_Text, DM_Sans } from "next/font/google";
import { Providers } from "@/components/ui/Providers";
import "./globals.css";

const crimson = Crimson_Text({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Constellare | Quartos e Suítes de Hotel Moderno",
  description:
    "No Constellare, cada estadia é moldada por um design cuidadoso, um serviço intuitivo e um percurso leve da primeira consulta ao check-out.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f0e6",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${crimson.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
