import { motion } from 'motion/react';
import { SERVICES_DATA, Service } from '../data';
import { Hammer, Home, Construction, Layers, DoorOpen, ShieldAlert, Wrench, Building, ArrowRight, Check } from 'lucide-react';

// Icon Map to dynamically resolve Lucide components from static data strings
const IconMap = {
  Hammer,
  Home,
  Construction,
  Layers,
  DoorOpen,
  ShieldAlert,
  Wrench,
  Building
};

interface ServicesProps {
  onOpenQuoteModal: (service?: string) => void;
}

export default function Services({ onOpenQuoteModal }: ServicesProps) {
  return (
    <section id="services" className="relative py-24 bg-slate-900 text-slate-100 overflow-hidden">
      {/* Visual background details */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#020617_1px,transparent_1px),linear-gradient(to_bottom,#020617_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
      
      {/* Decorative ambient glowing circles */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#28DDD6] font-semibold">
            Comprehensive Joinery Solutions
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Specialized Carpentry Services
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] mx-auto rounded-full" />
          <p className="text-slate-400 font-light leading-relaxed text-sm sm:text-base">
            No job is too structural or too refined. We deliver top-tier timber craftsmanship across all stages of residential builds, commercial subcontracting, and high-end residential remodels.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="services-grid">
          {SERVICES_DATA.map((service: Service, idx) => {
            const IconComponent = IconMap[service.iconName] || Hammer;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-md transition-all hover:border-[#28DDD6]/40 hover:shadow-cyan-950/10 hover:shadow-lg"
              >
                <div>
                  {/* Service Card Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-[#28DDD6] group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-[#28DDD6] group-hover:to-[#5E7EE5] transition-all duration-300 mb-5">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-sans text-lg font-bold text-slate-100 group-hover:text-white transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Service Specific Details List */}
                  <div className="border-t border-slate-900 pt-4 mb-6">
                    <ul className="space-y-2">
                      {service.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="h-3.5 w-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => onOpenQuoteModal(service.id)}
                  className="flex items-center justify-between w-full mt-auto text-xs font-semibold text-slate-300 group-hover:text-cyan-400 transition-colors pt-2 border-t border-slate-900/40"
                >
                  <span>Request service quote</span>
                  <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1.5 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Subcontractor banner */}
        <div className="mt-16 rounded-2xl border border-slate-800 bg-slate-950/40 p-6 md:p-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6" id="services-subcon-banner">
          <div className="space-y-2 max-w-3xl">
            <h4 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Need a Punctual Subcontractor for a Larger Build?
            </h4>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              We work seamlessly alongside main contractors, timber frame providers, house-builders, and architects across Newcastle & Tyne & Wear. Fully CSCS safety compliant, properly equipped, and comprehensively insured.
            </p>
          </div>
          <button
            onClick={() => onOpenQuoteModal('first-fix')}
            className="flex-shrink-0 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 py-3 px-6 font-bold text-sm text-slate-200 hover:text-white transition-all active:scale-[0.98]"
          >
            Subcontract Enquiries
          </button>
        </div>

      </div>
    </section>
  );
}
