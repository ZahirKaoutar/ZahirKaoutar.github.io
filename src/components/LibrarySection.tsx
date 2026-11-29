import { useState } from 'react';
import { BookMarked, Github } from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolioData';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { FeaturedProject } from '../types/portfolio';
import { GitHubRepoCard } from './GitHubRepoCard';
import { MagicalBookCard } from './MagicalBookCard';
import { OpenBookModal } from './OpenBookModal';

export function LibrarySection() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const { repos, isLive } = useGitHubRepos();

  return (
    <section id="library" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      {/* Grand Shelf Header */}
      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#a78bfa] uppercase">
            La Grande Bibliothèque
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#f3efe6] sm:text-5xl">
            Tomes des Projets Phares
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#c2bba8]">
            Sélectionnez n&apos;importe quel volume de la bibliothèque pour ouvrir ses pages,
            explorer l&apos;architecture système et consulter l&apos;implémentation sur GitHub.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/10 bg-[#0d1324] px-3.5 py-1.5 font-mono text-xs text-[#c2bba8]">
          <BookMarked className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
          <span>4 Volumes Sélectionnés</span>
        </div>
      </div>

      {/* 4 Featured 3D Books Grid */}
      <div className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {FEATURED_PROJECTS.map((project, index) => (
          <MagicalBookCard
            key={project.id}
            project={project}
            index={index}
            onOpen={setSelectedProject}
          />
        ))}
      </div>

      {/* Wooden/Obsidian Shelf Edge */}
      <div
        aria-hidden="true"
        className="mt-6 h-3 w-full rounded-full bg-gradient-to-r from-transparent via-[#8b5cf6]/25 to-transparent blur-[1px]"
      />

      {/* Additional GitHub Archive Shelf */}
      <div className="mt-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#f3efe6]">
              Archives des Dépôts GitHub
            </h3>
            <p className="mt-1 text-xs text-[#c2bba8]">
              Autres dépôts publics vérifiés de{' '}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a78bfa] underline-offset-4 hover:underline"
              >
                @{PROFILE.githubUsername}
              </a>
              {isLive && (
                <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  ● API GitHub en direct
                </span>
              )}
            </p>
          </div>

          <a
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#f3efe6]/15 bg-[#141b2d] px-3.5 py-2 text-xs font-medium text-[#f3efe6] transition-colors hover:border-[#8b5cf6]/50"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Voir tous les dépôts
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {repos.map((repo) => (
            <GitHubRepoCard key={repo.name} repo={repo} />
          ))}
        </div>
      </div>

      {/* Interactive Book Modal */}
      <OpenBookModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

