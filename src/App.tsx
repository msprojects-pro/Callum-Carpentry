import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import FloatingCall from './components/FloatingCall';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenQuoteModal = (serviceId?: string) => {
    if (serviceId) {
      setSelectedService(serviceId);
    } else {
      setSelectedService('staircases'); // default service
    }
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Sticky Top Navigation */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Content Layout */}
      <main>
        
        {/* Full-impact Hero section */}
        <Hero onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Company story & subcontracting credibility */}
        <About />

        {/* Core Services grid */}
        <Services onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Showcase Portfolio with image filters & lightbox viewer */}
        <Gallery />

        {/* Genuine builder & homeowner ratings */}
        <Testimonials />

        {/* Interactive map & direct communication forms */}
        <Contact />

      </main>

      {/* Comprehensive brand footer & sitemap */}
      <Footer />

      {/* Responsive mobile floating phone CTA */}
      <FloatingCall />

      {/* Interactive step-by-step Quote Form modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
        defaultService={selectedService}
      />

    </div>
  );
}
