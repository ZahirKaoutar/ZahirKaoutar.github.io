import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Code2, Container, Database, Layout } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Brain> = {
  'ai-ml': Brain,
  backend: Code2,
  frontend: Layout,
  databases: Database,
  devops: Container,
};

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#a78bfa] uppercase">
          Arcana &amp; Craft
        </p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#f3efe6] sm:text-5xl">
          Technical Skills
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[#c2bba8]">
          Technologies practiced across verified GitHub repositories and professional internships.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Code2;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
              }}
              className="group rounded-2xl border border-[#f3efe6]/10 bg-[#0d1324]/85 p-6 transition-colors hover:border-[#8b5cf6]/40"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8b5cf6]/30 bg-[#141b2d] text-[#a78bfa]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#f3efe6]">
                    {category.title}
                  </h3>
                  <p className="text-xs text-[#c2bba8]/80">{category.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#f3efe6]/10 bg-[#141b2d] px-2.5 py-1 font-mono text-xs text-[#f3efe6]/90 transition-colors group-hover:border-[#8b5cf6]/25"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

