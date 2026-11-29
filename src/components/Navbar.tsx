import { useState } from 'react';
import { BookOpen, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { libraryAudio } from '../utils/sound';

const NAV_LINKS = [
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Bibliothèque', href: '#library' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [muted, setMuted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    libraryAudio.setMuted(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#f3efe6]/10 bg-[#080c17]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-[#f3efe6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded-md px-1"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8b5cf6]/40 bg-[#141b2d] text-[#a78bfa] transition-colors group-hover:border-[#8b5cf6]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-serif text-xl font-semibold tracking-wide">
            K. Zahir
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#c2bba8] transition-colors hover:text-[#f3efe6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Activer les sons de pages' : 'Couper les sons de pages'}
            title={muted ? 'Activer les sons de pages' : 'Couper les sons de pages'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#f3efe6]/15 bg-[#141b2d]/80 text-[#c2bba8] transition-colors hover:border-[#8b5cf6]/50 hover:text-[#f3efe6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Ouvrir le menu de navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#f3efe6]/15 bg-[#141b2d]/80 text-[#c2bba8] transition-colors hover:text-[#f3efe6] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#f3efe6]/10 bg-[#0d1324] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-2 py-1.5 text-sm font-medium text-[#c2bba8] hover:bg-[#141b2d] hover:text-[#f3efe6]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

