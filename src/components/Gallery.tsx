import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_DATA, GalleryItem } from '../data';
import { Maximize2, X, Info, Calendar, MapPin } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'roofing' | 'staircase' | 'doors' | 'first-fix'>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filters: { label: string; value: 'all' | 'roofing' | 'staircase' | 'doors' | 'first-fix' }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Staircase Remodels', value: 'staircase' },
    { label: 'Roofing Work', value: 'roofing' },
    { label: 'Doors & Windows', value: 'doors' },
    { label: 'Timber Framing', value: 'first-fix' },
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="relative py-24 bg-slate-950 text-slate-100 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#28DDD6] font-semibold">
            Fine Timber Showcases
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Our Carpentry Portfolio
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] mx-auto rounded-full" />
          <p className="text-slate-400 font-light leading-relaxed text-sm sm:text-base">
            Take a look at some of our recently completed residential joinery and structural building subcontractor work across Newcastle upon Tyne and the surrounding districts.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="gallery-filters-bar">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 border cursor-pointer ${
                activeFilter === filter.value
                  ? 'bg-gradient-to-r from-[#28DDD6] to-[#5E7EE5] border-transparent text-slate-950 font-bold shadow-md shadow-cyan-400/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid (Smooth Layout Transitions) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          id="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item: GalleryItem) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-900 bg-slate-900/30 shadow-md hover:border-slate-800 transition-all cursor-pointer"
                onClick={() => setLightboxItem(item)}
              >
                {/* Image Frame */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-950 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle dark overlay on hover */}
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/45 transition-colors duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="rounded-full bg-slate-950/80 border border-slate-800 p-3.5 text-cyan-400 shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Maximize2 className="h-5 w-5" />
                    </motion.div>
                  </div>

                  {/* Absolute category badge */}
                  <div className="absolute top-4 left-4 rounded-md bg-slate-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-cyan-400 border border-slate-800">
                    {item.categoryLabel}
                  </div>
                </div>

                {/* Footer specs inside card */}
                <div className="p-5 space-y-1.5 bg-slate-900/20">
                  <h3 className="font-sans text-base font-bold text-white group-hover:text-[#28DDD6] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-light line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state fallback */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            No projects found in this category. We are constantly updating our portfolio.
          </div>
        )}

      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxItem(null)}
              className="absolute inset-0 bg-slate-950/95 backdrop-blur-md"
            />

            {/* Lightbox container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 text-slate-100 shadow-2xl z-10"
              id="lightbox-panel"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-20 rounded-full bg-slate-950/80 p-2.5 text-slate-300 hover:text-white border border-slate-800 hover:bg-slate-900 transition-colors"
                id="btn-close-lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left side: Image */}
                <div className="lg:col-span-8 bg-slate-950 flex items-center justify-center max-h-[60vh] lg:max-h-[80vh]">
                  <img
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain max-h-[50vh] lg:max-h-[70vh]"
                  />
                </div>

                {/* Right side: Case details */}
                <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-900">
                  <div className="space-y-4">
                    <span className="inline-block rounded-md bg-cyan-950/40 text-cyan-400 border border-cyan-900 px-2 py-0.5 text-xs font-bold uppercase tracking-wider">
                      {lightboxItem.categoryLabel}
                    </span>
                    <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                      {lightboxItem.title}
                    </h3>
                    <div className="h-[1px] w-full bg-slate-800" />
                    <p className="text-sm text-slate-300 font-light leading-relaxed">
                      {lightboxItem.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-800 space-y-3">
                    <div className="flex items-center gap-2.5 text-xs text-slate-400">
                      <MapPin className="h-4 w-4 text-cyan-400" />
                      <span>Newcastle upon Tyne & Surrounding Areas</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-slate-400">
                      <Calendar className="h-4 w-4 text-cyan-400" />
                      <span>Completed Handover & Approved</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-slate-400">
                      <Info className="h-4 w-4 text-cyan-400" />
                      <span>Precision Joint Woodcraft</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
