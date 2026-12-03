import { Nav } from '../components/Nav';
import { Hero } from '../components/Hero';
import { Studio } from '../components/Studio';
import { Services } from '../components/Services';
import { Showcase } from '../components/Showcase';
import { Featured } from '../components/Featured';
import { Process } from '../components/Process';
import { Commitments } from '../components/Commitments';
import { Faq } from '../components/Faq';
import { Enquiry } from '../components/Enquiry';
import { Footer } from '../components/Footer';
import { useTitle } from '../lib/useTitle';

export default function Home() {
  useTitle('PixelForge — Website Design & Development Studio');
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Studio />
        <Services />
        <Showcase />
        <Featured />
        <Process />
        <Commitments />
        <Faq />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
