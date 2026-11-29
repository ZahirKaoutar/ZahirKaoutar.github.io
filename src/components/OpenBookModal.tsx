import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { FeaturedProject } from '../types/portfolio';
import { libraryAudio } from '../utils/sound';

interface OpenBookModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function OpenBookModal({ project, onClose }: OpenBookModalProps) {
  const [spread, setSpread] = useState<0 | 1>(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setSpread(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && spread === 0) {
        libraryAudio.playPageTurn();
        setSpread(1);
      }
      if (e.key === 'ArrowLeft' && spread === 1) {
        libraryAudio.playPageTurn();
        setSpread(0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, spread, onClose]);

  const handleTurnPage = (next: 0 | 1) => {
    if (next === spread) return;
    libraryAudio.playPageTurn();
    setSpread(next);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="open-book-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070f]/85 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, rotateX: 8 }
            }
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, rotateX: 6 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="perspective-1500 relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#f3efe6]/20 bg-[#0d1324] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
          >
            {/* Top Book Bar */}
            <div className="flex items-center justify-between border-b border-[#f3efe6]/10 bg-[#080c17]/90 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: project.bookTheme.accentColor }}
                >
                  {project.bookTheme.chapterLabel}
                </span>
                <span className="hidden text-[#f3efe6]/25 sm:inline">|</span>
                <span className="hidden font-mono text-xs text-[#c2bba8] sm:inline">
                  ZahirKaoutar/{project.repoName}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#c2bba8]">
                  Spread {spread + 1} / 2
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project book"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#f3efe6]/15 bg-[#141b2d] text-[#c2bba8] transition-colors hover:border-[#8b5cf6] hover:text-[#f3efe6]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Book Two-Page Spread Content */}
            <div className="relative flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={spread}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: spread === 1 ? -10 : 10 }
                  }
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateY: spread === 1 ? 10 : -10 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: 'easeOut' }}
                  className="grid min-h-[460px] divide-y divide-[#f3efe6]/10 md:grid-cols-2 md:divide-x md:divide-y-0"
                >
                  {spread === 0 ? (
                    <>
                      {/* SPREAD 1 - LEFT PAGE: Overview, Problem & Solution */}
                      <div className="paper-surface flex flex-col justify-between p-6 sm:p-8">
                        <div>
                          <span className="inline-block rounded-full border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 px-3 py-0.5 text-xs font-medium text-[#a78bfa]">
                            {project.category}
                          </span>
                          <h2
                            id="open-book-title"
                            className="mt-3 font-serif text-3xl font-semibold text-[#f3efe6] sm:text-4xl"
                          >
                            {project.title}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#c2bba8]">
                            {project.summary}
                          </p>

                          {project.disclaimer && (
                            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                              <AlertTriangle
                                className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                                aria-hidden="true"
                              />
                              <span>{project.disclaimer}</span>
                            </div>
                          )}

                          <div className="mt-6 space-y-4">
                            <div>
                              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                                The Problem
                              </h3>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#c2bba8]">
                                {project.problem}
                              </p>
                            </div>
                            <div>
                              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                                The Solution
                              </h3>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#c2bba8]">
                                {project.solution}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-wrap gap-3 pt-4 border-t border-[#f3efe6]/10">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#8b5cf6] px-4 py-2.5 text-xs font-semibold text-[#f3efe6] transition-colors hover:bg-[#7c3aed]"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            View on GitHub
                          </a>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl border border-[#f3efe6]/20 bg-[#141b2d] px-4 py-2.5 text-xs font-semibold text-[#f3efe6] transition-colors hover:border-[#8b5cf6]"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                              Live Demo
                            </a>
                          )}
                        </div>
                      </div>

                      {/* SPREAD 1 - RIGHT PAGE: Key Features & Highlights */}
                      <div className="paper-surface flex flex-col justify-between p-6 sm:p-8">
                        <div className="space-y-6">
                          <div>
                            <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#f3efe6]">
                              <Sparkles className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                              Key Technical Features
                            </h3>
                            <ul className="mt-4 space-y-3 text-sm text-[#c2bba8]">
                              {project.features.map((feat, i) => (
                                <li key={i} className="flex gap-3">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b5cf6]" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl border border-[#f3efe6]/10 bg-[#080c17]/50 p-4">
                            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                              Verified Highlights
                            </h4>
                            <ul className="mt-2.5 space-y-2 text-xs text-[#f3efe6]/90">
                              {project.highlights.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="text-[#a78bfa]">✦</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 flex justify-end border-t border-[#f3efe6]/10 pt-4">
                          <button
                            type="button"
                            onClick={() => handleTurnPage(1)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#8b5cf6]/40 bg-[#141b2d] px-4 py-2 text-xs font-semibold text-[#f3efe6] transition-colors hover:bg-[#8b5cf6]/20"
                          >
                            Architecture &amp; Stack
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* SPREAD 2 - LEFT PAGE: Architecture & Technologies */}
                      <div className="paper-surface flex flex-col justify-between p-6 sm:p-8">
                        <div className="space-y-6">
                          <div>
                            <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#f3efe6]">
                              <Layers className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                              System Architecture
                            </h3>
                            <div className="mt-4 space-y-3">
                              {project.architecture.map((node, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-xl border border-[#f3efe6]/10 bg-[#080c17]/60 p-3.5"
                                >
                                  <p className="font-mono text-xs font-semibold text-[#a78bfa]">
                                    {node.layer}
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-[#c2bba8]">
                                    {node.detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">
                              Technologies Used
                            </h4>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {project.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-lg border border-[#f3efe6]/12 bg-[#141b2d] px-2.5 py-1 font-mono text-xs text-[#f3efe6]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex justify-start border-t border-[#f3efe6]/10 pt-4">
                          <button
                            type="button"
                            onClick={() => handleTurnPage(0)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#f3efe6]/15 bg-[#141b2d] px-4 py-2 text-xs font-semibold text-[#f3efe6] transition-colors hover:border-[#8b5cf6]"
                          >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            Back to Overview
                          </button>
                        </div>
                      </div>

                      {/* SPREAD 2 - RIGHT PAGE: Screenshots & Repository */}
                      <div className="paper-surface flex flex-col justify-between p-6 sm:p-8">
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-[#f3efe6]">
                            Visual Artifacts &amp; Source
                          </h3>

                          {project.screenshots.length > 0 ? (
                            <div className="mt-4 space-y-4">
                              {project.screenshots.map((shot, idx) => (
                                <figure
                                  key={idx}
                                  className="overflow-hidden rounded-xl border border-[#f3efe6]/15 bg-[#080c17]"
                                >
                                  <img
                                    src={shot.url}
                                    alt={shot.caption}
                                    loading="lazy"
                                    className="max-h-72 w-full object-contain bg-white/95 p-2"
                                  />
                                  <figcaption className="border-t border-[#f3efe6]/10 px-3 py-2 font-mono text-[11px] text-[#c2bba8]">
                                    {shot.caption}
                                  </figcaption>
                                </figure>
                              ))}
                            </div>
                          ) : (
                            <div className="mt-4 rounded-xl border border-dashed border-[#f3efe6]/20 bg-[#080c17]/50 p-6 text-center">
                              <p className="font-serif text-lg text-[#f3efe6]">
                                Source Code &amp; Documentation
                              </p>
                              <p className="mt-2 text-xs leading-relaxed text-[#c2bba8]">
                                No static UI screenshots are currently published in the{' '}
                                <span className="font-mono text-[#a78bfa]">
                                  {project.repoName}
                                </span>{' '}
                                repository. Explore the full codebase, notebooks, and configuration
                                directly on GitHub.
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#f3efe6]/10 pt-4">
                          <span className="font-mono text-[11px] text-[#c2bba8]">
                            github.com/ZahirKaoutar/{project.repoName}
                          </span>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#8b5cf6] px-4 py-2 text-xs font-semibold text-[#f3efe6] transition-colors hover:bg-[#7c3aed]"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            Open Repository
                          </a>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

