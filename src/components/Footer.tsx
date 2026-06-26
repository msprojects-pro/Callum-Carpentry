import { Phone, Mail, MapPin, Clock, ArrowUp, Hammer } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026; // Set to the current year as indicated in container metadata

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 font-light" id="app-footer">
      
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Column 1: Logo & brand bio */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5 group">
              <div className="h-10 w-10 flex items-center justify-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-slate-900 to-slate-950 shadow-inner">
                <span className="font-sans text-sm font-black tracking-tight bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] bg-clip-text text-transparent">
                  CC
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-base sm:text-lg font-extrabold tracking-tight text-white leading-none">
                  Callum<span className="bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] bg-clip-text text-transparent">Carpentry</span>
                </span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-slate-500 leading-none mt-1">
                  Newcastle & North East
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Covering all aspects of residential carpentry, custom oak staircases, roof cuts, first-fix framing, and second-fix detailing in Newcastle upon Tyne and the surrounding North East districts.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span>Punctual, fully insured & CSCS safety compliant</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Sitemap
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>
                <a href="#home" className="hover:text-cyan-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-cyan-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-cyan-400 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-cyan-400 transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick specs contact */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                <a href="tel:+447462141149" className="hover:text-white transition-colors">
                  +44 7462 141149
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                <a href="mailto:CallumCarpentry@outlook.com" className="hover:text-white transition-colors truncate">
                  CallumCarpentry@outlook.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Newcastle upon Tyne, North East United Kingdom</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#28DDD6] flex-shrink-0" />
                <span>Always open for builder and public enquirers</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Lower Copyright section */}
      <div className="border-t border-slate-900 bg-slate-950/60 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-center sm:text-left">
            &copy; {currentYear} CallumCarpentry. All rights reserved. Registered & Operating in Newcastle upon Tyne, United Kingdom.
          </p>

          <div className="flex items-center gap-5">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">
              Terms of Service
            </span>
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-1.5 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 py-1 px-2.5 font-semibold text-slate-400 hover:text-white transition-all cursor-pointer"
              title="Scroll to Top"
              id="btn-scroll-top"
            >
              Top <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
