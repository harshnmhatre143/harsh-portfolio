import SmoothScroll from "@/components/SmoothScroll";
import AmbientBackground from "@/components/AmbientBackground";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import AboutSection from "@/components/AboutSection";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen text-zinc-100">
        <AmbientBackground />
        <Navbar />
        <ScrollyCanvas />
        <Projects />
        <AboutSection />
        <BackToTop />
      </main>
    </SmoothScroll>
  );
}