import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GitHubRepoCardData } from '../types/portfolio';

interface GitHubRepoCardProps {
  repo: GitHubRepoCardData;
}

export function GitHubRepoCard({ repo }: GitHubRepoCardProps) {
  const updatedDate = new Date(repo.pushed_at).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between rounded-2xl border border-[#f3efe6]/10 bg-[#0d1324]/80 p-5 transition-all hover:border-[#8b5cf6]/45 hover:bg-[#141b2d]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 text-[#a78bfa]">
            <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h4 className="font-mono text-sm font-semibold text-[#f3efe6] group-hover:text-[#a78bfa] transition-colors">
              {repo.name}
            </h4>
          </div>
          <ExternalLink
            className="h-3.5 w-3.5 shrink-0 text-[#c2bba8]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f3efe6]"
            aria-hidden="true"
          />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#c2bba8]">
          {repo.description || repo.fallbackSummary}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#f3efe6]/10 pt-3 font-mono text-[11px] text-[#c2bba8]/80">
        <span>{repo.language || 'Repository'}</span>
        <span>Updated {updatedDate}</span>
      </div>
    </a>
  );
}

