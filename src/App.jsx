import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductSection from './components/ProductSection';
import UmkmSection from './components/UmkmSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProductSection />
        <UmkmSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
