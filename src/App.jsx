import Nav from './components/Nav';
import Hero from './components/Hero';
import StatBand from './components/StatBand';
import Work from './components/Work';
import Story from './components/Story';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

function App() {
  useRevealOnScroll();

  return (
    <div>
      <Nav />
      <Hero />
      <StatBand />
      <Work />
      <Story />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
