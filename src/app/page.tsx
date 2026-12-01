
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Featured } from "@/components/sections/Featured";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { History } from "@/components/sections/History";
import { Location } from "@/components/sections/Location";
import { MenuShowcase } from "@/components/sections/MenuShowcase";
import { Order } from "@/components/sections/Order";
import { Reviews } from "@/components/sections/Reviews";
import { Marquee } from "@/components/ui/Marquee";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = SITE_URL
  ? { alternates: { canonical: new URL("/", SITE_URL) } }
  : {};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuShowcase />
        <Featured />
        <Marquee words={["Pão", "Carne", "Chapa", "Chimichurri"]} className="marquee--mustard" />
        <Gallery />
        <History />
        <Reviews />
        <Order videoSrc="/videos/chapa.mp4" />
        <Location />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
