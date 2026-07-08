import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Showcase from "@/components/sections/Showcase";
import Features from "@/components/sections/Features";
import Templates from "@/components/sections/Templates";
import Categories from "@/components/sections/Categories";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <Features />
        <Templates />
        <Categories />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
