import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Statistics from "@/components/Statistics";
import About from "@/components/About";
import MarqueeStrip from "@/components/MarqueeStrip";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedMenu from "@/components/FeaturedMenu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Statistics />
        <About />
        <MarqueeStrip />
        <WhyChooseUs />
        <FeaturedMenu />
        <Gallery />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
