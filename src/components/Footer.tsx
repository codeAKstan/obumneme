import React from 'react';
import { ArrowUp, ArrowRight, ExternalLink } from 'lucide-react';
import { SITE_DATA } from '../data';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="relative pt-28 pb-16 px-4 sm:px-8 border-t border-white/10 bg-[#090909]">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-white/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Header */}
        <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-neutral-400 mb-4">
          Direct Inquiry
        </span>

        {/* Catchphrase */}
        <h2
          className="text-5xl xs:text-6xl sm:text-8xl md:text-9xl font-black uppercase text-white tracking-tight leading-none mb-6 max-w-full break-words"
          style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
        >
          Let's Build Great Systems!
        </h2>

        {/* Statement */}
        <p
          className="text-base sm:text-2xl text-neutral-300 max-w-2xl font-normal leading-relaxed mb-8 sm:mb-10 px-2"
          style={{ fontFamily: '"Delight", sans-serif' }}
        >
          Open to{' '}
          <span className="text-emerald-400 font-medium">production mobile apps</span>,{' '}
          <span className="text-purple-400 font-medium">high-throughput backends</span>,{' '}
          <span className="text-amber-400 font-medium">smart-contract protocols</span>, or high-impact engineering leadership.
        </p>

        {/* Big CTA Button */}
        <a
          href={`mailto:${SITE_DATA.hero.email}`}
          className="group relative inline-flex items-center justify-center gap-2.5 sm:gap-3 px-6 sm:px-10 py-3.5 sm:py-5 rounded-full bg-white text-black font-bold text-sm sm:text-xl hover:bg-neutral-100 transition-all duration-300 shadow-[0_0_50px_rgba(255,255,255,0.3)] hover:scale-105 mb-12 sm:mb-14 max-w-full"
        >
          <span>Compose Mail ({SITE_DATA.hero.email})</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1.5 transition-transform" />
        </a>

        {/* Social connections */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-6 mb-12 sm:mb-16 px-2">
          <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider w-full sm:w-auto text-center mb-1 sm:mb-0">
            Verified Profiles:
          </span>
          {SITE_DATA.socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 hover:bg-white text-neutral-300 hover:text-black border border-white/10 text-xs sm:text-sm font-semibold transition-all duration-200"
            >
              <span>{social.label}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          ))}
        </div>

        {/* Bottom credits & Back to top button */}
        <div className="w-full pt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500 font-mono">
          <div className="text-left max-w-lg leading-relaxed">
            <p>© 2026 Obumneme Anigbo (@codeAKstan). Engineered with React Native, Expo, Next.js & Bun.</p>
            <p className="mt-1 text-neutral-600">Built with speed, offline resilience, and clean architecture.</p>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-white hover:text-black text-neutral-300 border border-white/10 transition-all duration-300 group shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
