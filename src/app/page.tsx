import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { DivisionCards } from "@/components/sections/DivisionCards";
import { Architecture } from "@/components/sections/Architecture";
import { MissionVision } from "@/components/sections/MissionVision";
import { Leadership } from "@/components/sections/Leadership";
import { PartnershipCTA } from "@/components/sections/PartnershipCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CompanyIntro />
        <DivisionCards />
        <Architecture />
        <MissionVision />
        <Leadership />
        <PartnershipCTA />
      </main>
      <Footer />
    </>
  );
}
