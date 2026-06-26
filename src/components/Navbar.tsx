import { useState, useEffect } from 'react';
import { Menu, X, Phone, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenQuoteModal: (service?: string) => void;
}

export default function Navbar({ onOpenQuoteModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-950/90 border-b border-slate-900/80 shadow-lg backdrop-blur-md py-3'
            : 'bg-transparent py-5'
        }`}
        id="app-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo area */}
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center rounded-full border border-cyan-400/30 group-hover:border-cyan-400/70 transition-colors bg-gradient-to-br from-slate-900 to-slate-950 shadow-inner">
                <span className="font-sans text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                  CC
                </span>
                <div className="absolute inset-0 rounded-full bg-[#28DDD6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-lg sm:text-xl font-extrabold tracking-tight text-white leading-none">
                  Callum<span className="bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] bg-clip-text text-transparent">Carpentry</span>
                </span>
                <span className="text-[10px] sm:text-xs font-medium tracking-widest uppercase text-slate-400 leading-none mt-1">
                  Newcastle & North East
                </span>
              </div>
            </a>

            {/* Desktop Navigation links */}
            <nav className="hidden md:flex items-center gap-1.5 lg:gap-3" id="desktop-nav">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-sm font-medium text-slate-300 hover:text-white px-3 py-2 rounded-lg transition-colors duration-200 hover:bg-slate-900/40"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+447462141149"
                className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/40 py-2 px-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-700 transition-all duration-200"
              >
                <Phone className="h-4 w-4 text-cyan-400" />
                <span>+44 7462 141149</span>
              </a>

              <button
                onClick={() => onOpenQuoteModal()}
                className="relative overflow-hidden rounded-lg bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] p-[1.5px] font-semibold text-white focus:outline-none transition-transform hover:scale-[1.02] active:scale-[0.98]"
                id="btn-nav-quote"
              >
                <span className="flex items-center justify-center gap-1.5 rounded-md bg-slate-950 py-1.5 px-4 text-sm font-bold tracking-wide transition-colors hover:bg-transparent duration-300">
                  Get Free Quote
                </span>
              </button>
            </div>

            {/* Mobile hamburger menu toggle */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href="tel:+447462141149"
                className="flex items-center justify-center h-10 w-10 rounded-lg border border-slate-800 bg-slate-900 text-slate-200 active:bg-slate-800 transition-colors"
                title="Call Now"
              >
                <Phone className="h-4 w-4 text-cyan-400" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex items-center justify-center h-10 w-10 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Toggle Menu"
                id="btn-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-slate-950 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 z-40 w-72 max-w-xs bg-slate-950 border-l border-slate-900 p-6 pt-24 shadow-2xl md:hidden"
              id="mobile-drawer"
            >
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-semibold text-slate-300 hover:text-white transition-colors py-1.5 border-b border-slate-900"
                  >
                    {link.name}
                  </a>
                ))}

                <div className="flex flex-col gap-3 mt-6">
                  <a
                    href="tel:+447462141149"
                    className="flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900 py-3 text-sm font-bold text-white transition-colors active:bg-slate-800"
                  >
                    <Phone className="h-4 w-4 text-cyan-400" />
                    <span>Call +44 7462 141149</span>
                  </a>

                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenQuoteModal();
                    }}
                    className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] py-3 text-sm font-bold text-white shadow-md active:opacity-90"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Request Free Quote</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
