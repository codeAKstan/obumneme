import React from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '../data';

export const Playground: React.FC = () => {
  return (
    <section id="playground" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Header */}
      <div className="flex flex-col items-start mb-12 sm:mb-16 max-w-3xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-pink-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Creative Lab
          </span>
        </div>

        <h2
          className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl font-black uppercase text-white tracking-tight leading-none"
          style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
        >
          Pixels At Play
        </h2>

        <p
          className="text-base sm:text-2xl text-neutral-300 mt-2 font-medium"
          style={{ fontFamily: '"Delight", sans-serif' }}
        >
          Explorations, Experiments, and Escapades
        </p>
      </div>

      {/* Responsive masonry / grid showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {SITE_DATA.playground.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-white/30 transition-all duration-500 shadow-xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col">
              <span className="text-[11px] font-mono uppercase text-emerald-400 tracking-wider mb-1">
                {item.category}
              </span>
              <h4
                className="text-lg font-bold text-white group-hover:text-emerald-200 transition-colors"
                style={{ fontFamily: '"Delight", sans-serif' }}
              >
                {item.title}
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
