import Backdrop from "@/components/three-d/backdrop";
import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Gallery from "@/components/sections/gallery";
import Pricing from "@/components/sections/pricing";
import Process from "@/components/sections/process";
import Testimonials from "@/components/sections/testimonials";
import About from "@/components/sections/about";
import Faq from "@/components/sections/faq";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Backdrop />
      <Navbar />
      <main className="relative z-10 overflow-x-clip">
        <Hero />
        <Services />
        <Gallery />
        <Pricing />
        <Process />
        <Testimonials />
        <About />
        <Faq />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}
