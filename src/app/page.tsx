import VideoIntro from "@/components/VideoIntro";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <VideoIntro />
      <SmoothScroll />
      <Navbar />
      <main className="bg-white">
        <Hero />
        <Portfolio />
        <ContactSection />
      </main>
    </>
  );
}
