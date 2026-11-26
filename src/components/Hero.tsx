import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '../data';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative h-[100dvh] min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-12 sm:pt-20 sm:pb-16 select-none"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[850px] h-[340px] sm:h-[550px] bg-gradient-to-tr from-white/[0.03] via-neutral-600/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Center Typography & CTAs (Unobstructed in the center) */}
      <div className="relative z-20 flex flex-col items-center text-center w-full max-w-6xl mx-auto pointer-events-auto select-none mt-2 sm:mt-4 px-2">
        {/* "Hello, I'm" with vertical fade gradient */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="-mb-1 sm:-mb-3 md:-mb-5 z-10"
        >
          <span
            className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight bg-gradient-to-b from-white via-neutral-300 to-neutral-700/60 bg-clip-text text-transparent uppercase leading-none whitespace-nowrap"
            style={{
              fontFamily: '"Mango Grotesque", sans-serif',
              fontWeight: 400,
            }}
          >
            Hello, I'm
          </span>
        </motion.div>

        {/* Big Name in Mango Grotesque bold/black - locked to a single line */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[14.5vw] sm:text-[13vw] md:text-[12vw] lg:text-[11vw] xl:text-[11.5rem] 2xl:text-[13rem] leading-[0.82] font-black uppercase tracking-tight text-white drop-shadow-[0_20px_40px_rgba(0,0,0,0.95)] whitespace-nowrap"
          style={{
            fontFamily: '"Mango Grotesque", sans-serif',
            fontWeight: 900,
          }}
        >
          {SITE_DATA.hero.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-4 sm:mt-6 text-xs sm:text-sm md:text-base text-neutral-300 max-w-md mx-auto font-normal leading-relaxed drop-shadow-md px-2"
        >
          {SITE_DATA.hero.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-5 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          {/* Direct Inquiry Button */}
          <a
            href={`mailto:${SITE_DATA.hero.email}`}
            className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-neutral-100 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:scale-105 w-full sm:w-auto"
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Available status badge */}
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#161616]/80 border border-white/10 text-xs text-neutral-300 backdrop-blur-md shadow-md w-full sm:w-auto">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium whitespace-nowrap">{SITE_DATA.hero.availability}</span>
          </div>
        </motion.div>
      </div>

      {/* Down indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity">
        <span className="text-[10px] tracking-widest uppercase text-neutral-400 font-mono">Scroll</span>
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-white to-transparent animate-bounce" />
      </div>
    </section>
  );
};
