import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, Palette, Terminal, Compass, Film } from 'lucide-react';
import { SITE_DATA } from '../data';

export const Services: React.FC = () => {
  const serviceIcons = [
    <Layers className="w-6 h-6 text-emerald-400" />,
    <Palette className="w-6 h-6 text-purple-400" />,
    <Terminal className="w-6 h-6 text-blue-400" />,
    <Compass className="w-6 h-6 text-amber-400" />,
    <Film className="w-6 h-6 text-pink-400" />
  ];

  return (
    <section id="services" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Header */}
      <div className="flex flex-col items-start mb-12 sm:mb-16 max-w-3xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Expertise & Capabilities
          </span>
        </div>

        <h2
          className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl font-black uppercase text-white tracking-tight leading-none"
          style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
        >
          Where I Can Help
        </h2>

        <p
          className="text-base sm:text-2xl text-neutral-300 mt-2 font-medium"
          style={{ fontFamily: '"Delight", sans-serif' }}
        >
          From discovery to delivery ...and everything in between.
        </p>
      </div>

      {/* Grid of service cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {SITE_DATA.services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative rounded-3xl bg-neutral-950/60 border border-white/10 hover:border-white/25 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1 backdrop-blur-md"
          >
            <div>
              {/* Card top */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                  {service.num}
                </span>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                  {serviceIcons[index] || <Sparkles className="w-6 h-6 text-white" />}
                </div>
              </div>

              {/* Title */}
              <h3
                className="text-2xl sm:text-3xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors"
                style={{ fontFamily: '"Delight", sans-serif' }}
              >
                {service.title}
              </h3>

              {/* Skills string */}
              <p className="text-sm text-neutral-400 leading-relaxed font-normal">
                {service.skills}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-500 uppercase">Consult / Build</span>
              <span className="w-2 h-2 rounded-full bg-neutral-600 group-hover:bg-white transition-colors" />
            </div>
          </motion.div>
        ))}

        {/* 6th Card: Call to action card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-emerald-500/30 p-8 flex flex-col justify-between shadow-2xl overflow-hidden group hover:border-emerald-500/60 transition-all duration-300"
        >
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                Let's Collaborate
              </span>
            </div>

            <h3
              className="text-3xl sm:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: '"Delight", sans-serif' }}
            >
              Have a visionary project in mind?
            </h3>

            <p className="text-sm text-neutral-400 leading-relaxed">
              ...and everything in between — to move your product forward from zero to one, or one to one hundred.
            </p>
          </div>

          <div className="mt-8">
            <a
              href={`mailto:${SITE_DATA.hero.email}`}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-lg group-hover:scale-105 transition-transform"
            >
              <span>Start a conversation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
