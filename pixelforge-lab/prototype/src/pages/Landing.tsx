import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Studio from '../components/Studio';
import Services from '../components/Services';
import Work from '../components/Work';
import Atelier from '../components/Atelier';
import Process from '../components/Process';
import Why from '../components/Why';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import MobileCta from '../components/MobileCta';

export default function Landing() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Studio />
        <Services />
        <Work />
        <Atelier />
        <Process />
        <Why />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
