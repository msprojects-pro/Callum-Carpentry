import { motion } from 'motion/react';
import { Phone, Calendar, ArrowRight, ShieldCheck, Award, MapPin } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: (service?: string) => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950"
    >
      {/* Background Image with teal/blue overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/carpentry_hero_bg_1782472257452.jpg"
          alt="Premium Timber Roof Construction Site"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-40 transform scale-105 select-none"
        />
        {/* Radical dark gradient mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-950/80 to-slate-950" />
        {/* Subtle radial glow of teal/blue overlay in corners */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text panel */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8 flex flex-col items-start space-y-6"
            id="hero-text-container"
          >
            {/* Top Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-slate-900/60 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-cyan-400 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#28DDD6] animate-pulse" />
              Covering Newcastle & The North East
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              High-End Carpentry & Building Services
            </motion.h1>

            {/* Sub-headline / Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl font-light leading-relaxed"
            >
              Covering all aspects of professional carpentry in Newcastle upon Tyne and across the North East UK. From structural roofing to elegant bespoke staircases, we bring flawless precision to every timber joint.
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
              id="hero-ctas"
            >
              {/* Quote CTA */}
              <button
                onClick={() => onOpenQuoteModal()}
                className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] p-[2px] font-bold text-white transition-all shadow-lg hover:shadow-cyan-500/15 duration-300 active:scale-[0.98]"
                id="btn-hero-quote"
              >
                <span className="flex items-center justify-center gap-2 rounded-[10px] bg-slate-950 py-3.5 px-6 font-extrabold text-sm tracking-wide transition-colors group-hover:bg-transparent duration-300">
                  Request Free Quote <ArrowRight className="h-4 w-4 text-[#28DDD6] group-hover:text-white transition-colors" />
                </span>
              </button>

              {/* Call CTA */}
              <a
                href="tel:+447462141149"
                className="flex items-center justify-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900 hover:border-slate-700 py-3.5 px-6 font-bold text-slate-200 hover:text-white transition-all backdrop-blur-sm active:scale-[0.98]"
                id="btn-hero-call"
              >
                <Phone className="h-4 w-4 text-cyan-400" />
                <span>Call Now: +44 7462 141149</span>
              </a>
            </motion.div>

            {/* Credentials / Trust indicators */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-900 w-full"
              id="hero-trust-indicators"
            >
              <div className="flex items-center gap-2.5 text-slate-400">
                <ShieldCheck className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Reliable Builder Subcontractor</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <Award className="h-5 w-5 text-[#5E7EE5] flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Flawless British Craftsmanship</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <Calendar className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Always Open for Enquiries</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Logo visual container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1, delay: 0.5 }}
            className="lg:col-span-4 hidden lg:flex justify-center"
            id="hero-logo-container"
          >
            <div className="relative p-6 rounded-full bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 shadow-2xl group flex flex-col items-center justify-center h-72 w-72">
              {/* Glowing outer aura */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/10 to-blue-500/10 animate-pulse blur-xl pointer-events-none" />
              <div className="absolute -inset-[1px] rounded-full bg-gradient-to-r from-[#28DDD6]/20 to-[#5E7EE5]/20 group-hover:from-[#28DDD6]/40 group-hover:to-[#5E7EE5]/40 transition-colors duration-500" />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <span className="font-sans text-7xl font-black tracking-tighter bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] bg-clip-text text-transparent transform group-hover:scale-105 transition-transform duration-500 select-none">
                  CC
                </span>
                <div className="h-[2px] w-12 bg-slate-800 my-3 group-hover:w-20 transition-all duration-500" />
                <span className="font-mono text-[10px] tracking-widest uppercase text-slate-500 font-bold">
                  EST. 2026
                </span>
                <span className="font-sans text-[11px] font-bold tracking-wider uppercase text-cyan-400 mt-1">
                  Premium Joinery
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Decorative slant divisor bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}
