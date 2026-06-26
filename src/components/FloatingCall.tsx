import { Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingCall() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5, type: 'spring' }}
      className="fixed bottom-6 right-6 z-40 md:hidden pointer-events-auto"
      id="mobile-floating-call"
    >
      <a
        href="tel:+447462141149"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] text-slate-950 shadow-2xl active:scale-95 transition-all focus:outline-none"
        title="Call Callum Now"
      >
        {/* Double animated pulse rings */}
        <span className="absolute inset-0 rounded-full bg-cyan-400/30 animate-ping opacity-60" />
        
        {/* Phone Icon */}
        <Phone className="h-6 w-6 text-slate-950 stroke-[2.5]" />
      </a>
    </motion.div>
  );
}
