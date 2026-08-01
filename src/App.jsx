import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import BentoGrid from './components/BentoGrid';
import Vision from './components/Vision';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <BentoGrid />
      <Vision />
      <Footer />
    </div>
  );
}

export default App;
