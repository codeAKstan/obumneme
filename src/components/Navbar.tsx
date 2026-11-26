import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_DATA } from '../data';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const showFullNav = scrolled || isHovered;

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#services' },
    { label: 'Lab', href: '#playground' },
    { label: 'Contact', href: '#footer' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 pt-3 sm:pt-4 pb-2 pointer-events-none">
      {/* Mobile Top Bar (< md) */}
      <div className="md:hidden pointer-events-auto flex items-center justify-between w-full max-w-md px-4 py-2.5 rounded-full bg-[#141414]/90 backdrop-blur-xl border border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
        <a
          href="#"
          className="text-white font-black tracking-tighter text-2xl uppercase px-1"
          style={{ fontFamily: '"Mango Grotesque", "PP Right Grotesk", sans-serif' }}
        >
          OA
        </a>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/15 transition-all duration-200"
          >
            <span>Resume</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-neutral-300 hover:text-white rounded-full bg-white/5 border border-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Floating Dynamic Pill (>= md) */}
      <motion.nav
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        layout
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        className={`hidden md:flex pointer-events-auto items-center justify-center transition-colors duration-300 ${
          showFullNav
            ? 'px-6 py-2.5 rounded-full bg-[#141414]/90 backdrop-blur-xl border border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.8)] max-w-2xl w-full justify-between'
            : 'px-5 py-2.5 rounded-2xl bg-[#181818]/80 backdrop-blur-md border border-white/10 shadow-lg hover:border-white/20'
        }`}
      >
        <AnimatePresence mode="wait">
          {!showFullNav ? (
            /* Minimal Top Hero State: OA Monogram */
            <motion.div
              key="compact"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setIsHovered(true)}
            >
              <span
                className="text-white font-black tracking-tighter text-2xl uppercase px-2 select-none"
                style={{ fontFamily: '"Mango Grotesque", "PP Right Grotesk", sans-serif' }}
              >
                OA
              </span>
            </motion.div>
          ) : (
            /* Expanded Nav bar on Scroll / Hover */
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-between w-full"
            >
              {/* Left links */}
              <div className="flex items-center gap-6 text-sm font-medium text-neutral-300">
                {navLinks.slice(0, 3).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="relative py-1 text-neutral-300 hover:text-white transition-colors duration-200 group"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </div>

              {/* Center Monogram */}
              <a
                href="#"
                className="text-white font-black tracking-tighter text-2xl uppercase px-2 hover:scale-105 transition-transform"
                style={{ fontFamily: '"Mango Grotesque", "PP Right Grotesk", sans-serif' }}
              >
                OA
              </a>

              {/* Right links & Resume */}
              <div className="flex items-center gap-6 text-sm font-medium text-neutral-300">
                {navLinks.slice(3).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="relative py-1 text-neutral-300 hover:text-white transition-colors duration-200 group"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}

                <a
                  href={SITE_DATA.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/15 transition-all duration-200 group"
                >
                  <span>Resume</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto fixed inset-0 bg-[#0c0c0c]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-7 text-xl font-medium text-neutral-200 z-50 md:hidden px-6"
          >
            {/* Top close button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-white transition-colors text-2xl font-semibold tracking-wide"
              >
                {link.label}
              </a>
            ))}

            <a
              href={SITE_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-white text-black font-semibold text-lg mt-4 shadow-xl hover:bg-neutral-100 transition-colors"
            >
              <span>Resume</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
