import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Platforms from './components/Platforms';
import SportsCarousel from './components/SportsCarousel';
import Categories from './components/Categories';
import Trending from './components/Trending';
import StreamingServices from './components/StreamingServices';
import Plans from './components/Plans';
import Download from './components/Download';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar />
      <Hero />
      <Platforms />
      <SportsCarousel />
      <Categories />
      <Trending />
      <StreamingServices />
      <Plans />
      <Download />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
