import AboutUs from "@/components/About";
import Contact from "@/components/Contact";
import Director from "@/components/Director";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LinkSection from "@/components/LinkSection";
import Service from "@/components/Service";
import TopperStudent from "@/components/TopperStudent";
import Header from "@/components/header/Header";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <LinkSection />
      <AboutUs />
      <Contact />
      <Director />
      <Service />
      <TopperStudent />
      <Footer />
    </>
  );
}
