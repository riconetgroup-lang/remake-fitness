import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import StatsBar from "@/components/sections/StatsBar";
import Features from "@/components/sections/Features";
import BMICalculator from "@/components/features/BMICalculator";
import Pricing from "@/components/sections/Pricing";
import Programs from "@/components/sections/Programs";
import Trainers from "@/components/sections/Trainers";
import ClassSchedule from "@/components/features/ClassSchedule";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Marquee />
      <StatsBar />
      <Features />
      <BMICalculator />
      <Pricing />
      <Programs />
      <Trainers />
      <ClassSchedule />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <BottomNav />
    </main>
  );
}
