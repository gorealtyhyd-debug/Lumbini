import { Header } from "@/components/sections/Header";
import { MobileMenu } from "@/components/sections/MobileMenu";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Overview } from "@/components/sections/Overview";
import { Philosophy } from "@/components/sections/Philosophy";
import { Highlights } from "@/components/sections/Highlights";
import { MasterPlan } from "@/components/sections/MasterPlan";
import { Configurations } from "@/components/sections/Configurations";
import { FloorPlans } from "@/components/sections/FloorPlans";
import { Clubhouse } from "@/components/sections/Clubhouse";
import { Amenities } from "@/components/sections/Amenities";
import { Signature } from "@/components/sections/Signature";
import { Landscape } from "@/components/sections/Landscape";
import { PricingCalculator } from "@/components/sections/PricingCalculator";
import { Gallery } from "@/components/sections/Gallery";
import { Location } from "@/components/sections/Location";
import { Faq } from "@/components/sections/Faq";
import { Enquiry } from "@/components/sections/Enquiry";
import { Footer } from "@/components/sections/Footer";
import { EnquiryModal } from "@/components/sections/EnquiryModal";
import { FloatingButton } from "@/components/sections/FloatingButton";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Overview />
        <Philosophy />
        <Highlights />
        <MasterPlan />
        <Configurations />
        <FloorPlans />
        <Clubhouse />
        <Amenities />
        <Signature />
        <PricingCalculator />
        <Gallery />
        <Landscape />
        <Location />
        <Faq />
        <Enquiry />
      </main>
      <Footer />
      <MobileMenu />
      <EnquiryModal />
      <FloatingButton />
    </>
  );
}
