import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Heart, Languages as LanguagesIcon, MapPin } from 'lucide-react';
import { ABOUT_BIO, EDUCATION, INTERESTS, LANGUAGES, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
      >
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-widest text-[#a78bfa] uppercase">
            Prologue
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#f3efe6] sm:text-5xl">
            À propos
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Biography, Languages & Interests */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#f3efe6]/10 bg-[#0d1324]/80 p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#a78bfa]">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-[#c2bba8]">
                {ABOUT_BIO.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#f3efe6]/10 bg-[#0d1324]/80 p-6">
                <div className="mb-4 flex items-center gap-2">
                  <LanguagesIcon className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-semibold text-[#f3efe6]">Langues</h3>
                </div>
                <ul className="space-y-2 text-sm text-[#c2bba8]">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.name} className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#f3efe6]">{lang.name}</span>
                      <span className="text-xs text-[#c2bba8]/80">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#f3efe6]/10 bg-[#0d1324]/80 p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Heart className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-semibold text-[#f3efe6]">
                    Centres d&apos;intérêt
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-[#f3efe6]/10 bg-[#141b2d] px-3 py-1.5 text-xs font-medium text-[#f3efe6]/90"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#f3efe6]/10 bg-[#0d1324]/80 p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#a78bfa]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-[#f3efe6]">
                  Formation
                </h3>
              </div>

              <ol className="relative space-y-6 border-l border-[#8b5cf6]/30 pl-5">
                {EDUCATION.map((edu) => (
                  <li key={edu.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#8b5cf6] bg-[#080c17]"
                    />
                    <p className="font-mono text-xs text-[#a78bfa]">{edu.period}</p>
                    <h4 className="mt-0.5 text-sm font-semibold text-[#f3efe6]">
                      {edu.institution}
                    </h4>
                    <p className="mt-0.5 text-sm text-[#c2bba8]">{edu.program}</p>
                    {edu.note && (
                      <p className="mt-1 text-xs italic text-[#c2bba8]/70">{edu.note}</p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

