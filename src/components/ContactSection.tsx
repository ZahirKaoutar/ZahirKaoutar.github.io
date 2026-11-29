import { motion, useReducedMotion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
        className="rounded-3xl border border-[#f3efe6]/12 bg-[#0d1324]/90 p-8 text-center shadow-2xl sm:p-12"
      >
        <p className="text-xs font-semibold tracking-widest text-[#a78bfa] uppercase">
          Épilogue
        </p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#f3efe6] sm:text-5xl">
          Me Contacter
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#c2bba8]">
          À la recherche d&apos;une pré-embauche ou d&apos;un poste junior en développement Full
          Stack, développement logiciel ou Intelligence Artificielle à Safi, Marrakech ou en
          télétravail.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <a
            href={`tel:${PROFILE.phone}`}
            className="flex flex-col items-center gap-2 rounded-xl border border-[#f3efe6]/10 bg-[#141b2d]/80 p-4 text-sm font-medium text-[#f3efe6] transition-all hover:border-[#8b5cf6]/50 hover:bg-[#192238]"
          >
            <Phone className="h-5 w-5 text-[#a78bfa]" aria-hidden="true" />
            <span>Téléphone</span>
            <span className="font-mono text-[11px] text-[#c2bba8]">{PROFILE.phone}</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="flex flex-col items-center gap-2 rounded-xl border border-[#f3efe6]/10 bg-[#141b2d]/80 p-4 text-sm font-medium text-[#f3efe6] transition-all hover:border-[#8b5cf6]/50 hover:bg-[#192238]"
          >
            <Mail className="h-5 w-5 text-[#a78bfa]" aria-hidden="true" />
            <span>Email</span>
            <span className="max-w-full truncate font-mono text-[11px] text-[#c2bba8]">
              {PROFILE.email}
            </span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 rounded-xl border border-[#f3efe6]/10 bg-[#141b2d]/80 p-4 text-sm font-medium text-[#f3efe6] transition-all hover:border-[#8b5cf6]/50 hover:bg-[#192238]"
          >
            <Linkedin className="h-5 w-5 text-[#a78bfa]" aria-hidden="true" />
            <span>LinkedIn</span>
            <span className="font-mono text-[11px] text-[#c2bba8]">kaoutar-zahir</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 rounded-xl border border-[#f3efe6]/10 bg-[#141b2d]/80 p-4 text-sm font-medium text-[#f3efe6] transition-all hover:border-[#8b5cf6]/50 hover:bg-[#192238]"
          >
            <Github className="h-5 w-5 text-[#a78bfa]" aria-hidden="true" />
            <span>GitHub</span>
            <span className="font-mono text-[11px] text-[#c2bba8]">@ZahirKaoutar</span>
          </a>

          <a
            href={PROFILE.cvUrl}
            download
            className="flex flex-col items-center gap-2 rounded-xl border border-[#8b5cf6]/35 bg-[#8b5cf6]/15 p-4 text-sm font-medium text-[#f3efe6] transition-all hover:border-[#8b5cf6] hover:bg-[#8b5cf6]/25 sm:col-span-2 lg:col-span-1"
          >
            <Download className="h-5 w-5 text-[#a78bfa]" aria-hidden="true" />
            <span>Télécharger CV</span>
            <span className="font-mono text-[11px] text-[#c2bba8]">CV PDF</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}

