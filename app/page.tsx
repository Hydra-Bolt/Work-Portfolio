import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Works from "@/components/Works";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div >
      <div className="p-5 md:pl-20 md:pr-20">
      <Header/>
      <Hero/>
      <Works/>
      <Projects/>
      <Testimonials/>
      <Contact/>
      </div>
      <Footer/>
    </div>
  );
}
