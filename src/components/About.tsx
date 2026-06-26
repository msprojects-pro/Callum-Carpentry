import { motion } from 'motion/react';
import { ShieldCheck, Truck, Users, HardHat, Check, Award } from 'lucide-react';

export default function About() {
  const coreValues = [
    {
      title: 'Precision Jointing',
      description: 'Every roof cut, staircase angle, and door hanging is completed to fine-tolerance margins using professional machinery.',
      icon: Award,
      color: 'text-cyan-400'
    },
    {
      title: 'Site Safety & Cards',
      description: 'Fully compliant with standard health and safety requirements. Clean, safe working environments maintained on every domestic or commercial build.',
      icon: HardHat,
      color: 'text-indigo-400'
    },
    {
      title: 'Trusted Subcontractor',
      description: 'A reliable, punctual partner for main builders and construction firms across Newcastle, working seamlessly inside site schedules.',
      icon: Users,
      color: 'text-cyan-400'
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-slate-950 text-slate-100 overflow-hidden">
      {/* Decorative ambient glowing lines */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
          
          {/* Left Column: Main story copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#28DDD6] font-semibold">
                Established Craftsmanship
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Newcastle’s Premier Carpentry Subcontractor & Installer
              </h2>
            </div>

            <p className="text-slate-300 font-light leading-relaxed">
              At <strong className="text-white font-semibold">CallumCarpentry</strong>, we take profound pride in timber construction. Operating from Newcastle upon Tyne, we cover all aspects of domestic joinery and structural carpentry. Whether it's crafting a complex pitch roof on a new build, completing elegant internal second-fix trim, or executing architectural oak stair conversions, we deliver outstanding results.
            </p>

            <p className="text-slate-300 font-light leading-relaxed">
              For builders and general contractors, CallumCarpentry is a high-caliber subcontractor. We understand the pressures of site deadlines, budget guidelines, and building control standards. Punctual, fully insured, and highly organized, we keep your building site running smoothly and your client handovers flawless.
            </p>

            {/* List checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {[
                'Full structural roofing & framing',
                'Bespoke luxury oak stair conversions',
                'Flawless internal door hanging & second fix',
                'Reliable subcontractor for builders',
                'Comprehensive insurance cover',
                'Serving all areas of Tyne & Wear / North East'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-950 text-cyan-400">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className="text-sm text-slate-200 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Key metrics / Bento cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4" id="about-stats-grid">
            
            {/* Highlighted core credentials */}
            <div className="sm:col-span-2 rounded-2xl border border-slate-900 bg-slate-900/40 p-6 backdrop-blur-sm relative group hover:border-slate-800/80 transition-colors">
              <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-br from-cyan-400/10 to-transparent rounded-tr-2xl pointer-events-none" />
              <ShieldCheck className="h-8 w-8 text-[#28DDD6] mb-4" />
              <h4 className="text-lg font-bold text-white mb-2">Newcastle & North East Wide</h4>
              <p className="text-sm text-slate-400 font-light">
                Serving Gosforth, Jesmond, Ponteland, Tynemouth, Gateshead, and all nearby areas in the North East. We travel to your domestic site or commercial plot.
              </p>
            </div>

            {/* Stat Card 1 */}
            <div className="rounded-2xl border border-slate-900 bg-slate-900/40 p-6 text-center backdrop-blur-sm">
              <span className="block text-4xl font-extrabold text-white tracking-tight bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1">
                100%
              </span>
              <span className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Reliability Rate
              </span>
              <p className="text-xs text-slate-500 font-light leading-snug">
                Punctual starts, clear quote agreements, and strict milestone targets.
              </p>
            </div>

            {/* Stat Card 2 */}
            <div className="rounded-2xl border border-slate-900 bg-slate-900/40 p-6 text-center backdrop-blur-sm">
              <span className="block text-4xl font-extrabold text-white tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-1">
                24/7
              </span>
              <span className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Always Responsive
              </span>
              <p className="text-xs text-slate-500 font-light leading-snug">
                Always open for direct builder subcontractor and domestic calls.
              </p>
            </div>

          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-16 border-t border-slate-900" id="about-features-row">
          {coreValues.map((value, idx) => {
            const Icon = value.icon;
            return (
              <div
                key={idx}
                className="flex gap-4 p-5 rounded-xl border border-slate-900/60 bg-slate-950 hover:border-slate-800 transition-colors"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900/90 border border-slate-800 ${value.color} flex-shrink-0`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1.5">{value.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
