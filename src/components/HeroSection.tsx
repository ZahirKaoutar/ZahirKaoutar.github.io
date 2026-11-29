import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-4 py-20 sm:px-6"
    >
      {/* Subtle ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b5cf6]/8 blur-[130px]"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/30 bg-[#141b2d]/80 px-4 py-1.5 text-xs font-medium tracking-widest text-[#a78bfa] uppercase"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Bibliothèque Numérique d&apos;Intelligence
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-serif text-5xl font-semibold tracking-tight text-[#f3efe6] sm:text-7xl"
        >
          {PROFILE.name}
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-lg font-medium text-[#a78bfa] sm:text-xl"
        >
          <span>{PROFILE.roles[0]}</span>
          <span aria-hidden="true" className="text-[#f3efe6]/30">
            ·
          </span>
          <span>{PROFILE.roles[1]}</span>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#c2bba8] sm:text-lg"
        >
          &ldquo;{PROFILE.intro}&rdquo;
        </motion.p>

        {/* Primary CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#library"
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#8b5cf6] px-6 py-3 text-sm font-semibold text-[#f3efe6] shadow-lg shadow-[#8b5cf6]/20 transition-all hover:bg-[#7c3aed] hover:shadow-[#8b5cf6]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
          >
            Explorer mes projets
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.cvUrl}
            download
            className="inline-flex items-center gap-2.5 rounded-xl border border-[#f3efe6]/20 bg-[#141b2d]/90 px-6 py-3 text-sm font-semibold text-[#f3efe6] transition-all hover:border-[#8b5cf6]/50 hover:bg-[#1a233a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
          >
            <Download className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
            Télécharger mon CV
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#f3efe6]/10 bg-[#0d1324]/80 px-4 py-2 text-xs font-medium text-[#c2bba8] transition-colors hover:border-[#8b5cf6]/40 hover:text-[#f3efe6]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#f3efe6]/10 bg-[#0d1324]/80 px-4 py-2 text-xs font-medium text-[#c2bba8] transition-colors hover:border-[#8b5cf6]/40 hover:text-[#f3efe6]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#f3efe6]/10 bg-[#0d1324]/80 px-4 py-2 text-xs font-medium text-[#c2bba8] transition-colors hover:border-[#8b5cf6]/40 hover:text-[#f3efe6]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

