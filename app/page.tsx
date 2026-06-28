import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Resume from "@/components/Resume";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Resume />
      <Portfolio />
      <div style={{ padding: "80px 0", background: "#F8F9FC" }}>
        <Testimonials />
      </div>
      {/* <Contact /> */}
      <Footer />
    </>
  );
}
