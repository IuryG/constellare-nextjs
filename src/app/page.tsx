import { TopBar } from "@/components/ui/TopBar";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { WhyStay } from "@/components/sections/WhyStay";
import { HowWeHost } from "@/components/sections/HowWeHost";
import { Rooms } from "@/components/sections/Rooms";
import { Testimonials } from "@/components/sections/Testimonials";
import { InteriorVideo } from "@/components/sections/InteriorVideo";
import { Articles } from "@/components/sections/Articles";
import { Faq } from "@/components/sections/Faq";
import { Follow } from "@/components/sections/Follow";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <TopBar />
      <main className="relative w-full">
        <Hero />
        <Philosophy />
        <WhyStay />
        <HowWeHost />
        <Rooms />
        <Testimonials />
        <InteriorVideo />
        <Articles />
        <Faq />
        <Follow />
        <Footer />
      </main>
    </>
  );
}
