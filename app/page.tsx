import Sidebar from "@/components/Sidebar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Chatbot from "@/components/Chatbot";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="bg-[#020A1A] text-white min-h-screen font-sans overflow-x-hidden scroll-smooth">
      <Sidebar />
      <div className="max-w-[1450px] mx-auto px-4 pb-4 pt-[80px] md:p-6 md:pl-[310px]">
        <main className="flex-1 min-w-0 space-y-6">
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Pricing />
          <Testimonials />
          <Contact />
        </main>
      </div>
      <Chatbot />
    </div>
  );
}