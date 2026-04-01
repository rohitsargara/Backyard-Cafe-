import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Experience from './components/Experience';
import About from './components/About';
import Menu from './components/Menu';
import Ambience from './components/Ambience';
import WhyUs from './components/WhyUs';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-beige font-sans text-ink selection:bg-terracotta selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Experience />
        <About />
        <Menu />
        <Ambience />
        <WhyUs />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
