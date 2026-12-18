import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import TrustBar from "@/components/TrustBar";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import PracticeAreas from "@/components/PracticeAreas";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CaseResults from "@/components/CaseResults";
import CTABand from "@/components/CTABand";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Statement />
        <TrustBar />
        <HowItWorks />
        <PracticeAreas />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <CaseResults />
        <CTABand />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
