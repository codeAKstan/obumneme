import React from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '../data';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/4 -left-20 w-64 sm:w-80 h-64 sm:h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section label */}
      <div className="flex items-center gap-2 mb-8 sm:mb-12">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
          Engineering Philosophy & Profile
        </span>
      </div>

      {/* Two-column Editorial Showcase: Left photo card, Right statement & stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-start">
        {/* Left Column: Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 xl:col-span-4 flex flex-col w-full max-w-md mx-auto lg:max-w-none"
        >
          <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl transition-all duration-500 hover:border-white/25">
            {/* Image */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-950">
              <img
                src="/assets/profile-mock.jpg"
                alt="Obumneme Anigbo"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-700 filter grayscale contrast-110 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Status pill inside photo */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] text-white font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Engagements</span>
              </div>

              {/* Caption info at bottom of photo */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col text-left">
                <span className="text-white font-bold text-lg sm:text-xl leading-tight">
                  {SITE_DATA.hero.name} Anigbo
                </span>
                <span className="text-xs text-neutral-300 font-mono mt-0.5">
                  Mobile & Full-Stack Systems Engineer
                </span>
              </div>
            </div>

            {/* Sub-card details */}
            <div className="p-4 sm:p-5 flex flex-col gap-2.5 text-xs text-neutral-400 border-t border-white/5 bg-neutral-950/70">
              <div className="flex items-center justify-between">
                <span className="font-mono text-neutral-500 uppercase text-[10px] tracking-wider">Based in</span>
                <span className="text-neutral-200 font-medium">Nigeria · Global Remote 🌍</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-neutral-500 uppercase text-[10px] tracking-wider">Focus</span>
                <span className="text-neutral-200 font-medium">React Native · Systems · Web3</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Statement & Stats */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between h-full">
          {/* Main Philosophy statement with responsive inline badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-[2.1rem] xl:text-[2.4rem] font-medium leading-[1.4] sm:leading-[1.38] tracking-tight text-neutral-200"
            style={{ fontFamily: '"Delight", sans-serif' }}
          >
            I engineer{' '}
            <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 hover:scale-105 transition-transform text-xs sm:text-base">
              <span className="font-semibold text-rose-200">mobile applications</span>
            </span>{' '}
            and distributed systems that balance rock-solid reliability, sub-millisecond execution, and real-world impact. With deep specialization in{' '}
            <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 hover:scale-105 transition-transform text-xs sm:text-base">
              <span className="font-mono text-blue-200">React Native (Expo SDK 58)</span>
            </span>{' '}
            and modern full-stack web architectures, I understand both{' '}
            <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 hover:scale-105 transition-transform text-xs sm:text-base">
              <span className="font-semibold text-emerald-200">low-level runtime optimization</span>
            </span>{' '}
            (Hermes engine, deterministic caching) and{' '}
            <span className="text-white underline decoration-white/30 underline-offset-8">resilient cloud backends</span>. Currently leading the mobile testing and CBT examination infrastructure for{' '}
            <span className="inline-flex items-center align-middle mx-1 my-0.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-amber-950/60 border border-amber-500/30 text-amber-300 hover:scale-105 transition-transform text-xs sm:text-base">
              <span className="font-semibold text-amber-200">Avero Academy</span>
            </span>, empowering healthcare candidates to conquer licensure examinations with confidence.
          </motion.div>

          {/* Key stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-white/10">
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
                  className="text-3xl sm:text-4xl md:text-5xl font-black text-white"
                  style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
                >
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs text-neutral-400 mt-1 uppercase tracking-wider font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
