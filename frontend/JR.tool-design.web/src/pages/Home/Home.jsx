import Hero from "../../components/Hero/Hero.jsx";
import Services from "../../components/Services/Services.jsx";
import About from "../../components/About/About.jsx";
import Gallery from "../../components/Gallery/Gallery.jsx";
import Contact from "../../components/Contact/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Contact />
    </>
  );
}
