import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { FeaturedProject } from '../types/portfolio';
import { libraryAudio } from '../utils/sound';

interface MagicalBookCardProps {
  project: FeaturedProject;
  index: number;
  onOpen: (project: FeaturedProject) => void;
}

export function MagicalBookCard({ project, index, onOpen }: MagicalBookCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const { bookTheme } = project;

  const handleClick = () => {
    libraryAudio.playBookOpen();
    onOpen(project);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
      }}
      className="perspective-1500 group h-full"
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Ouvrir le tome du projet ${project.title}`}
        className="relative flex h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa] rounded-r-2xl"
      >
        {/* 3D Book Container */}
        <motion.div
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -10,
                  rotateY: -12,
                  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="preserve-3d relative flex min-h-[340px] h-full w-full overflow-hidden rounded-l-sm rounded-r-2xl border border-[#f3efe6]/15 shadow-[0_22px_45px_-12px_rgba(0,0,0,0.85)] transition-shadow duration-300 group-hover:shadow-[0_28px_60px_-12px_rgba(139,92,246,0.28)]"
        >
          {/* Book Spine */}
          <div
            className="relative flex w-8 shrink-0 flex-col items-center justify-between border-r border-black/40 py-5"
            style={{ backgroundColor: bookTheme.spineColor }}
          >
            <div className="h-full w-full book-spine-shadow absolute inset-0 pointer-events-none" />
            <span
              className="relative z-10 font-serif text-xs font-semibold tracking-widest"
              style={{ color: bookTheme.foilColor }}
            >
              {bookTheme.romanNumeral}
            </span>
            <span
              className="relative z-10 h-12 w-px opacity-40"
              style={{ backgroundColor: bookTheme.foilColor }}
            />
            <span
              className="relative z-10 h-2 w-2 rounded-full opacity-70"
              style={{ backgroundColor: bookTheme.accentColor }}
            />
          </div>

          {/* Front Cover */}
          <div
            className={`relative flex flex-1 flex-col justify-between bg-gradient-to-br ${bookTheme.coverGradient} p-6`}
          >
            {/* Inner gilded foil frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-r-xl border opacity-25 transition-opacity duration-300 group-hover:opacity-50"
              style={{ borderColor: bookTheme.foilColor }}
            />

            {/* Top Header */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className="font-mono text-[11px] font-medium tracking-wider uppercase"
                style={{ color: bookTheme.accentColor }}
              >
                {bookTheme.chapterLabel}
              </span>
              <span className="rounded-full border border-[#f3efe6]/15 bg-[#080c17]/60 px-2.5 py-0.5 text-[10px] font-medium text-[#c2bba8]">
                {project.category.split('·')[0].trim()}
              </span>
            </div>

            {/* Center Title & Emblem */}
            <div className="relative z-10 my-auto py-4">
              <h3 className="font-serif text-2xl font-semibold leading-snug text-[#f3efe6] sm:text-[26px]">
                {project.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#c2bba8]">
                {project.subtitle}
              </p>
            </div>

            {/* Bottom Tech & Open Prompt */}
            <div className="relative z-10 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#f3efe6]/12 bg-[#080c17]/55 px-2 py-0.5 font-mono text-[10px] text-[#f3efe6]/85"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="px-1 font-mono text-[10px] text-[#c2bba8]">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#f3efe6]/10 pt-3 text-xs font-medium text-[#f3efe6]">
                <span className="inline-flex shrink-0 items-center gap-1.5 text-[#a78bfa] transition-transform duration-300 group-hover:translate-x-1">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Ouvrir le tome
                </span>
                <span className="min-w-0 truncate font-mono text-[10px] text-[#c2bba8]/70">
                  {project.repoName}
                </span>
              </div>
            </div>
          </div>

          {/* Right Page Edges */}
          <div
            aria-hidden="true"
            className="w-2 shrink-0 bg-gradient-to-r from-[#d8d0be] via-[#ede6d6] to-[#bfb6a2] opacity-85"
          />
        </motion.div>
      </button>
    </motion.div>
  );
}

