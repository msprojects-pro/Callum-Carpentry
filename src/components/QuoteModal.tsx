import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Phone, Mail, FileText, ArrowRight, Calendar } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function QuoteModal({ isOpen, onClose, defaultService = '' }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService || 'staircases',
    details: '',
    timeline: 'soon',
    isSubcontractor: 'no'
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
    
    // Simulate API request
    setTimeout(() => {
      console.log('--- Quote Request Submitted ---');
      console.log(formData);
      console.log('------------------------------');
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'staircases',
      details: '',
      timeline: 'soon',
      isSubcontractor: 'no'
    });
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            id="modal-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 shadow-2xl"
            id="modal-content"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <h3 className="font-sans text-xl font-bold tracking-tight text-white">Request a Free Quote</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                id="btn-close-modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content body */}
            <div className="p-6 overflow-y-auto max-h-[80vh]">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4" id="quote-form">
                  <p className="text-sm text-slate-400">
                    Get in touch today. Fill out the details below and Callum will get back to you with a competitive, free quotation.
                  </p>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Full Name *</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 pl-3 pr-10 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Phone Number *</label>
                      <div className="relative">
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. 07462 141149"
                          className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Email Address *</label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Required Service</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3 text-sm text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="roofing" className="bg-slate-900">Roofing & Roof Work</option>
                      <option value="first-fix" className="bg-slate-900">First Fix Carpentry</option>
                      <option value="second-fix" className="bg-slate-900">Second Fix Carpentry</option>
                      <option value="staircases" className="bg-slate-900">Staircase Remodels & Install</option>
                      <option value="doors" className="bg-slate-900">Doors & Windows</option>
                      <option value="timber-framing" className="bg-slate-900">Timber Framing</option>
                      <option value="general-joinery" className="bg-slate-900">General Carpentry & Joinery</option>
                      <option value="property-maintenance" className="bg-slate-900">Property Maintenance & Repairs</option>
                    </select>
                  </div>

                  {/* Are you a commercial contractor? */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Are you a Builder / Subcontractor enquirer?</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                        <input
                          type="radio"
                          name="isSubcontractor"
                          value="yes"
                          checked={formData.isSubcontractor === 'yes'}
                          onChange={handleChange}
                          className="accent-cyan-400 h-4 w-4 bg-slate-950"
                        />
                        Yes, looking for a subcontractor
                      </label>
                      <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                        <input
                          type="radio"
                          name="isSubcontractor"
                          value="no"
                          checked={formData.isSubcontractor === 'no'}
                          onChange={handleChange}
                          className="accent-cyan-400 h-4 w-4 bg-slate-950"
                        />
                        No, domestic home project
                      </label>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Project Details *</label>
                    <textarea
                      name="details"
                      required
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Please describe the work needed (e.g. dimensions, wood type preference, Newcastle location, etc.)..."
                      rows={4}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3 text-sm text-white placeholder-slate-600 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Estimated Timeline</label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950/50 py-2.5 px-3 text-sm text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all cursor-pointer"
                    >
                      <option value="asap" className="bg-slate-900">ASAP / Urgent</option>
                      <option value="soon" className="bg-slate-900">Within the next month</option>
                      <option value="flexible" className="bg-slate-900">Flexible / Quote for future planning</option>
                    </select>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] p-[1px] font-semibold text-white focus:outline-none transition-transform active:scale-[0.98] mt-6"
                    id="submit-quote-btn"
                  >
                    <span className="flex items-center justify-center gap-2 rounded-lg bg-slate-950 py-3 px-4 text-sm font-bold tracking-wide transition-all hover:bg-transparent duration-300">
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Processing Request...
                        </>
                      ) : (
                        <>
                          Send Quote Request <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </span>
                  </button>
                </form>
              ) : (
                /* Success screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-8 text-center"
                  id="quote-success-panel"
                >
                  <div className="relative mb-6">
                    <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl animate-pulse" />
                    <CheckCircle2 className="h-16 w-16 text-cyan-400 relative z-10" />
                  </div>
                  <h4 className="font-sans text-2xl font-bold tracking-tight text-white mb-2">Quote Request Received!</h4>
                  <p className="text-sm text-slate-400 max-w-sm mb-6">
                    Thank you, <span className="text-white font-semibold">{formData.name}</span>. Callum has received your specifications for <span className="text-cyan-400 font-semibold">{formData.service.replace('-', ' ')}</span> work.
                  </p>
                  <div className="w-full rounded-xl border border-slate-800 bg-slate-950/40 p-4 mb-8 text-left text-xs text-slate-400 space-y-2 max-w-sm">
                    <p className="font-semibold text-slate-200">Summary of Request:</p>
                    <div className="flex items-center gap-2"><Phone className="h-3 w-3 text-cyan-400" /> <span>{formData.phone}</span></div>
                    <div className="flex items-center gap-2"><Mail className="h-3 w-3 text-cyan-400" /> <span>{formData.email}</span></div>
                    <div className="flex items-start gap-2">
                      <FileText className="h-3.5 w-3.5 text-cyan-400 mt-0.5" />
                      <p className="line-clamp-2 italic">{formData.details}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mb-6">
                    We will review and call or email you back with estimated figures shortly.
                  </p>
                  <button
                    onClick={handleReset}
                    className="rounded-lg bg-slate-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-all"
                    id="btn-close-success"
                  >
                    Close Window
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
