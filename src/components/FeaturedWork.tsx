import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { SITE_DATA, Project } from '../data';

export const FeaturedWork: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? SITE_DATA.projects : SITE_DATA.projects.slice(0, 3);

  return (
    <section id="work" className="relative py-20 sm:py-28 px-3 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-12 sm:mb-16 max-w-3xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Selected Work
          </span>
        </div>

        <h2
          className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl font-black uppercase text-white tracking-tight leading-none"
          style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
        >
          Beyond Aesthetics
        </h2>

        <p
          className="text-base sm:text-2xl text-neutral-300 mt-2 font-medium"
          style={{ fontFamily: '"Delight", sans-serif' }}
        >
          Shaping strategy, systems & scalable solutions
        </p>

        {/* Heads-up note banner */}
        <div className="mt-5 sm:mt-6 p-3.5 sm:p-4 rounded-none bg-neutral-900/70 border border-white/10 backdrop-blur-md flex items-start gap-2.5 sm:gap-3">
          <span className="text-xs sm:text-sm font-bold text-amber-400 uppercase tracking-wider shrink-0 mt-0.5">
            Heads-up:
          </span>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            These case studies go beyond the visuals, diving deep into the thinking, process and strategy behind each solution. Each tells a story of challenges, iterations, and impact.
          </p>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-16 sm:space-y-28 md:space-y-32">
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </div>

      {/* Toggle More Projects Button */}
      <div className="flex justify-center pt-12 sm:pt-16">
        <button
          onClick={() => {
            const nextState = !showAll;
            setShowAll(nextState);
            if (!nextState) {
              const el = document.getElementById('work');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/5 hover:bg-white text-neutral-200 hover:text-black border border-white/10 hover:border-white text-xs sm:text-sm font-semibold transition-all duration-300 shadow-xl hover:shadow-[0_0_35px_rgba(255,255,255,0.25)] hover:scale-105 cursor-pointer w-full sm:w-auto"
        >
          <span>
            {showAll
              ? 'Show Fewer Projects'
              : `View More Projects (${SITE_DATA.projects.length - 3} More)`}
          </span>
          {showAll ? (
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          ) : (
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          )}
        </button>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8 }}
      className="group relative rounded-none bg-neutral-950/70 border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden p-4 sm:p-8 md:p-10 shadow-2xl backdrop-blur-md"
    >
      {/* Top Meta info */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          {project.badge ? (
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
              <span>{project.badge}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-neutral-400">
              <span>{project.year}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {project.readTime}
              </span>
            </div>
          )}
        </div>

        {/* View Project Link button */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/5 hover:bg-white text-neutral-300 hover:text-black border border-white/10 text-xs sm:text-sm font-semibold transition-all duration-300 group/btn"
        >
          <span>Explore Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      {/* Main Title */}
      <h3
        className="text-lg xs:text-xl sm:text-3xl md:text-5xl font-semibold text-white tracking-tight leading-snug mb-3 sm:mb-4 group-hover:text-neutral-100 transition-colors"
        style={{ fontFamily: '"Delight", sans-serif' }}
      >
        {project.title}
      </h3>

      <p className="text-xs sm:text-base text-neutral-400 max-w-3xl mb-6 sm:mb-8 leading-relaxed">
        {project.description}
      </p>

      {/* Desktop View Image Container (sharp, uncurved edges, natural aspect display) */}
      <div className="relative rounded-none overflow-hidden border border-white/10 bg-neutral-900 group-hover:border-white/25 transition-all duration-500">
        {project.video ? (
          <div className="relative w-full aspect-video bg-black">
            <video
              ref={videoRef}
              src={project.video}
              poster={project.heroImg}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Subtle glow indicator */}
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md text-[11px] font-mono text-neutral-300 border border-white/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Interactive Prototype</span>
            </div>
          </div>
        ) : (
          <div className="relative w-full overflow-hidden bg-neutral-950">
            <img
              src={project.heroImg}
              alt={project.title}
              className="w-full h-auto block object-cover group-hover:scale-[1.01] transition-transform duration-500"
              loading="lazy"
            />
          </div>
        )}
      </div>

      {/* Tags row */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-5 sm:mt-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 sm:px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs text-neutral-400 font-mono tracking-wide"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
};
