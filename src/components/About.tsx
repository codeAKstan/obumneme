import React from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '../data';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/4 -left-20 w-64 sm:w-80 h-64 sm:h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section label */}
      <div className="flex items-center gap-2 mb-8 sm:mb-10">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
          Engineering Philosophy
        </span>
      </div>

      {/* Main Philosophy statement with responsive inline badges */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-xl sm:text-3xl md:text-5xl lg:text-[3.25rem] font-medium leading-[1.4] sm:leading-[1.35] tracking-tight text-neutral-200"
        style={{ fontFamily: '"Delight", sans-serif' }}
      >
        I engineer{' '}
        <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 hover:scale-105 transition-transform text-xs sm:text-base md:text-lg">
          <span className="font-semibold text-rose-200">mobile applications</span>
        </span>{' '}
        and distributed systems that balance rock-solid reliability, sub-millisecond execution, and real-world impact. With deep specialization in{' '}
        <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 hover:scale-105 transition-transform text-xs sm:text-base md:text-lg">
          <span className="font-mono text-blue-200">React Native (Expo SDK 58)</span>
        </span>{' '}
        and modern full-stack web architectures, I understand both{' '}
        <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 hover:scale-105 transition-transform text-xs sm:text-base md:text-lg">
          <span className="font-semibold text-emerald-200">low-level runtime optimization</span>
        </span>{' '}
        (Hermes engine, deterministic caching) and{' '}
        <span className="text-white underline decoration-white/30 underline-offset-8">resilient cloud backends</span>. Currently leading the mobile testing and CBT examination infrastructure for{' '}
        <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-amber-950/60 border border-amber-500/30 text-amber-300 hover:scale-105 transition-transform text-xs sm:text-base md:text-lg">
          <span className="font-semibold text-amber-200">Avero Academy</span>
        </span>, empowering healthcare candidates to conquer licensure examinations with confidence.
      </motion.div>

      {/* Key stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-14 sm:mt-20 pt-8 sm:pt-12 border-t border-white/10">
        {SITE_DATA.about.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col"
          >
            <span
              className="text-3xl sm:text-5xl md:text-6xl font-black text-white"
              style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
            >
              {stat.value}
            </span>
            <span className="text-[11px] sm:text-xs md:text-sm text-neutral-400 mt-1 uppercase tracking-wider font-medium">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
