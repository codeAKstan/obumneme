import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SITE_DATA } from '../data';

export const Testimonials: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => {
    setActiveIdx((c) => (c === 0 ? SITE_DATA.testimonials.length - 1 : c - 1));
  };

  const next = () => {
    setActiveIdx((c) => (c === SITE_DATA.testimonials.length - 1 ? 0 : c + 1));
  };

  return (
    <section id="testimonials" className="relative py-28 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            testimonials
          </span>
        </div>

        <h2
          className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-white tracking-tight"
          style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
        >
          If words can speak louder than work?
        </h2>

        <p
          className="text-base sm:text-lg text-neutral-400 mt-2 font-normal"
          style={{ fontFamily: '"Delight", sans-serif' }}
        >
          A few voices that shaped the work — and me.
        </p>
      </div>

      {/* Testimonials cards display */}
      <div className="max-w-4xl mx-auto relative">
        <div className="relative min-h-[380px] sm:min-h-[420px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full rounded-3xl bg-neutral-950/80 border border-white/10 p-6 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col md:flex-row items-center gap-8"
            >
              {/* Testimonial Graphic Screenshot */}
              <div className="w-full md:w-1/2 rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-neutral-900 shrink-0">
                <img
                  src={SITE_DATA.testimonials[activeIdx].img}
                  alt={`Testimonial ${activeIdx + 1}`}
                  className="w-full h-auto object-cover max-h-[300px]"
                />
              </div>

              {/* Quote text and author */}
              <div className="w-full md:w-1/2 flex flex-col justify-between">
                <Quote className="w-10 h-10 text-neutral-600 mb-4" />
                <blockquote
                  className="text-lg sm:text-xl text-neutral-200 leading-relaxed font-normal mb-6"
                  style={{ fontFamily: '"Delight", sans-serif' }}
                >
                  "{SITE_DATA.testimonials[activeIdx].quote}"
                </blockquote>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-white text-base">
                      {SITE_DATA.testimonials[activeIdx].author}
                    </h4>
                    <p className="text-xs text-neutral-400 font-mono">
                      {SITE_DATA.testimonials[activeIdx].role} • {SITE_DATA.testimonials[activeIdx].company}
                    </p>
                  </div>

                  <span className="text-xs font-mono text-neutral-500">
                    0{activeIdx + 1} / 0{SITE_DATA.testimonials.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-white/5 hover:bg-white text-neutral-300 hover:text-black border border-white/10 transition-all duration-200"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {SITE_DATA.testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIdx ? 'w-8 bg-white' : 'w-2 bg-neutral-700 hover:bg-neutral-500'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full bg-white/5 hover:bg-white text-neutral-300 hover:text-black border border-white/10 transition-all duration-200"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
