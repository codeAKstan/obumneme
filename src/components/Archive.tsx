import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SITE_DATA } from '../data';

export const Archive: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<{ img: string; title: string } | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      id="archieve"
      onMouseMove={handleMouseMove}
      className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Floating Hover Image Preview */}
      {hoveredItem && (
        <motion.div
          className="fixed pointer-events-none z-50 rounded-2xl overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.9)] w-64 h-48 bg-neutral-900 hidden md:block"
          style={{
            left: mousePos.x + 20,
            top: mousePos.y - 120,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <img
            src={hoveredItem.img}
            alt={hoveredItem.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}

      {/* Header */}
      <div className="flex flex-col items-start mb-12 sm:mb-16 max-w-3xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Vault
          </span>
        </div>

        <h2
          className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl font-black uppercase text-white tracking-tight leading-none"
          style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
        >
          Archived Adventures
        </h2>

        <p
          className="text-base sm:text-2xl text-neutral-300 mt-2 font-medium"
          style={{ fontFamily: '"Delight", sans-serif' }}
        >
          A vault of designs, projects, and experiments that have shaped the journey over time.
        </p>
      </div>

      {/* Table list */}
      <div className="border-t border-white/10 divide-y divide-white/10">
        {SITE_DATA.archive.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredItem({ img: item.img, title: item.title })}
            onMouseLeave={() => setHoveredItem(null)}
            className="group flex flex-col sm:flex-row items-start sm:items-center justify-between py-5 sm:py-6 px-3 sm:px-4 rounded-xl hover:bg-white/[0.03] transition-colors duration-200"
          >
            <div className="flex items-center gap-4 sm:gap-8">
              <span className="text-xs sm:text-sm font-mono text-neutral-500 w-12">
                {item.year}
              </span>

              <h4
                className="text-xl sm:text-3xl font-semibold text-white group-hover:text-cyan-300 transition-colors"
                style={{ fontFamily: '"Delight", sans-serif' }}
              >
                {item.title}
              </h4>
            </div>

            <div className="flex items-center gap-4 mt-2 sm:mt-0">
              <span className="text-xs sm:text-sm text-neutral-400 font-mono">
                {item.type}
              </span>
              <div className="p-2 rounded-full bg-white/5 group-hover:bg-white text-neutral-400 group-hover:text-black transition-all duration-200">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
