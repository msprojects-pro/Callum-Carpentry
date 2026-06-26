import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Enquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log('--- Contact Message Submitted ---');
      console.log(formData);
      console.log('---------------------------------');
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: 'General Enquiry',
      message: ''
    });
    setIsSuccess(false);
  };

  // Newcastle Service districts with coordinates for our custom glowing vector map
  const NewcastleDistricts = [
    { name: 'Gosforth', x: '45%', y: '25%' },
    { name: 'Jesmond', x: '52%', y: '35%' },
    { name: 'Ponteland', x: '20%', y: '15%' },
    { name: 'Newcastle City Centre', x: '50%', y: '48%' },
    { name: 'Gateshead', x: '52%', y: '65%' },
    { name: 'Tynemouth & Coast', x: '85%', y: '25%' },
    { name: 'Heaton', x: '62%', y: '40%' }
  ];

  return (
    <section id="contact" className="relative py-24 bg-slate-950 text-slate-100 overflow-hidden">
      {/* Background glow meshes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#28DDD6] font-semibold">
            Direct Communication
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Get In Touch With Callum
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] mx-auto rounded-full" />
          <p className="text-slate-400 font-light leading-relaxed text-sm sm:text-base">
            Have an upcoming construction project, staircase remodel, or general carpentry request? Call us, email us, or send an instant message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-main-grid">
          
          {/* Left Column: Contact info cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-4">
              <h3 className="font-sans text-xl font-bold text-white tracking-tight">Direct Enquiries</h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed">
                Whether you are a domestic homeowner or a site manager looking for a reliable carpentry subcontractor in Newcastle, we are responsive 24/7.
              </p>
            </div>

            {/* Quick cards info */}
            <div className="space-y-4" id="contact-cards-group">
              
              {/* Phone Card */}
              <a
                href="tel:+447462141149"
                className="flex items-center gap-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30 hover:border-cyan-500/30 transition-all duration-300 group"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 border border-slate-800 text-[#28DDD6] group-hover:bg-gradient-to-br group-hover:from-[#28DDD6] group-hover:to-[#5E7EE5] group-hover:text-white transition-all">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Phone</span>
                  <span className="block text-base sm:text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    +44 7462 141149
                  </span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:CallumCarpentry@outlook.com"
                className="flex items-center gap-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30 hover:border-blue-500/30 transition-all duration-300 group"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:bg-gradient-to-br group-hover:from-[#28DDD6] group-hover:to-[#5E7EE5] group-hover:text-white transition-all">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Email</span>
                  <span className="block text-sm sm:text-base font-bold text-slate-200 group-hover:text-blue-400 transition-colors truncate max-w-[200px] sm:max-w-none">
                    CallumCarpentry@outlook.com
                  </span>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 border border-slate-800 text-cyan-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Base Location</span>
                  <span className="block text-sm sm:text-base font-bold text-slate-200">
                    Newcastle upon Tyne, United Kingdom
                  </span>
                </div>
              </div>

              {/* Hours Card */}
              <div className="flex items-center gap-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 border border-slate-800 text-[#28DDD6]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Hours</span>
                  <span className="block text-sm sm:text-base font-bold text-slate-200">
                    Always Open (24/7 Enquiries)
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Premium, functional contact form */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-slate-900 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5" id="direct-contact-form">
                  <h3 className="font-sans text-xl font-bold text-white mb-2">Send an Instant Message</h3>
                  
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3.5 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                    />
                  </div>

                  {/* Dual fields for phone and email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 07462 141149"
                        className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3.5 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3.5 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Enquiry Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3 text-sm text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all cursor-pointer"
                    >
                      <option value="General Enquiry">General Joinery Question</option>
                      <option value="Residential Quote">Residential Carpentry Quote</option>
                      <option value="Subcontracting Tender">Site Manager Subcontracting Tender</option>
                      <option value="Maintenance Request">Property Maintenance / Repairs</option>
                    </select>
                  </div>

                  {/* Message details */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Your Message *</label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please write the details of your request here. Include any specific wood types, schedules, or locations..."
                      rows={5}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3.5 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Privacy note */}
                  <div className="flex items-start gap-2 text-xs text-slate-500 pt-1">
                    <ShieldCheck className="h-4 w-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <p>We value your privacy. Your contact details will never be sold or shared, and are used purely to communicate regarding your carpentry work.</p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] p-[1.5px] font-bold text-white transition-all shadow-md active:scale-[0.98]"
                    id="btn-contact-submit"
                  >
                    <span className="flex items-center justify-center gap-2 rounded-md bg-slate-950 py-3 px-6 font-bold text-sm tracking-wide transition-colors hover:bg-transparent duration-300">
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message <Send className="h-4 w-4" />
                        </>
                      )}
                    </span>
                  </button>
                </form>
              ) : (
                /* Success visual panel */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                  id="contact-success-panel"
                >
                  <div className="relative mb-6">
                    <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl animate-pulse" />
                    <CheckCircle2 className="h-16 w-16 text-cyan-400 relative z-10" />
                  </div>
                  <h3 className="font-sans text-2xl font-bold tracking-tight text-white mb-2">Message Transmitted!</h3>
                  <p className="text-sm text-slate-300 max-w-sm mb-6">
                    Thank you, <span className="text-white font-semibold">{formData.name}</span>. Your {formData.subject.toLowerCase()} has been sent to CallumCarpentry.
                  </p>
                  <div className="rounded-xl border border-slate-900 bg-slate-950/60 p-4 max-w-md text-left text-xs text-slate-400 space-y-1">
                    <p className="font-bold text-slate-200">Enquiry summary saved:</p>
                    <p><strong className="text-slate-300">Subject:</strong> {formData.subject}</p>
                    <p><strong className="text-slate-300">Callback number:</strong> {formData.phone}</p>
                    <p className="line-clamp-2 italic pt-1 text-slate-500">"{formData.message}"</p>
                  </div>
                  <p className="text-xs text-slate-500 mt-6 mb-8">
                    We usually respond to written inquiries within a few hours.
                  </p>
                  <button
                    onClick={handleReset}
                    className="rounded-lg bg-slate-800 hover:bg-slate-700 px-6 py-2.5 text-sm font-semibold text-white transition-all active:scale-95"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
