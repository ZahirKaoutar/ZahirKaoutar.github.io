import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#a78bfa] uppercase">
          Chroniques
        </p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#f3efe6] sm:text-5xl">
          Expériences Professionnelles
        </h2>
      </div>

      <div className="relative space-y-8 border-l border-[#8b5cf6]/30 pl-6 sm:pl-8">
        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : idx * 0.08,
            }}
            className="relative rounded-2xl border border-[#f3efe6]/10 bg-[#0d1324]/85 p-6 sm:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#8b5cf6] bg-[#080c17] sm:-left-[41px]"
            />

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#a78bfa]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exp.company}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#c2bba8]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#f3efe6]">
                  {exp.role}
                </h3>
              </div>

              <span className="rounded-lg border border-[#8b5cf6]/30 bg-[#141b2d] px-3 py-1 font-mono text-xs text-[#a78bfa]">
                {exp.period}
              </span>
            </div>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#c2bba8]">
              {exp.description.map((line, i) => (
                <li key={i} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b5cf6]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#f3efe6]/10 bg-[#141b2d] px-2.5 py-1 font-mono text-xs text-[#f3efe6]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

