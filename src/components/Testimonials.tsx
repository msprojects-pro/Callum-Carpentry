import { motion } from 'motion/react';
import { TESTIMONIALS_DATA, Testimonial } from '../data';
import { Star, Quote, Shield, User } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 bg-slate-900 text-slate-100 overflow-hidden">
      {/* Visual backdrop circles */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#28DDD6] font-semibold">
            Proven Professionalism
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            What Builders & Homeowners Say
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] mx-auto rounded-full" />
          <p className="text-slate-400 font-light leading-relaxed text-sm sm:text-base">
            We hold ourselves to an uncompromising standard of joinery and punctuality. Read genuine reviews from residential clients and prominent building subcontractors across the North East.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="testimonials-grid">
          {TESTIMONIALS_DATA.map((testimonial: Testimonial, idx) => {
            return (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`relative rounded-2xl border bg-slate-950/90 p-6 sm:p-8 shadow-xl flex flex-col justify-between transition-colors ${
                  testimonial.isSubcontractorReview 
                    ? 'border-indigo-950/80 hover:border-indigo-500/30' 
                    : 'border-slate-850 hover:border-cyan-500/30'
                }`}
              >
                {/* Quote Icon floating */}
                <div className="absolute top-6 right-6 text-slate-800 pointer-events-none opacity-40">
                  <Quote className="h-10 w-10" />
                </div>

                <div className="space-y-4">
                  {/* Star Rating & Badges */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-cyan-400 text-cyan-400" />
                      ))}
                    </div>

                    {/* Badge type */}
                    {testimonial.isSubcontractorReview ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-indigo-950/60 border border-indigo-900/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                        <Shield className="h-3 w-3" /> Subcontract Partner
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md bg-cyan-950/60 border border-cyan-900/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                        <User className="h-3 w-3" /> Residential Client
                      </span>
                    )}
                  </div>

                  {/* Testimonial Copy */}
                  <p className="text-slate-300 font-light italic text-sm sm:text-base leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>

                {/* Testimonial author info */}
                <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-slate-900">
                  <div className={`h-11 w-11 rounded-full flex items-center justify-center font-bold text-sm border ${
                    testimonial.isSubcontractorReview 
                      ? 'bg-indigo-950/60 border-indigo-900 text-indigo-400' 
                      : 'bg-cyan-950/60 border-cyan-900 text-cyan-400'
                  }`}>
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">
                      {testimonial.role} {testimonial.company ? `at ${testimonial.company}` : ''}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Builder credentials panel */}
        <div className="mt-16 text-center border-t border-slate-900 pt-10 max-w-xl mx-auto" id="testimonials-footer-badge">
          <p className="text-xs text-slate-500 font-light">
            All reviews represent genuine, direct feedback received via sub-contract handovers and domestic build sign-offs. References and site contacts are available for main contractors upon serious enquiry.
          </p>
        </div>

      </div>
    </section>
  );
}
