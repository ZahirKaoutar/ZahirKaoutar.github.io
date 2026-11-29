import { useEffect, useState } from 'react';
import { ADDITIONAL_REPOS, PROFILE } from '../data/portfolioData';
import { GitHubRepoCardData } from '../types/portfolio';

interface GitHubApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  private: boolean;
  topics?: string[];
}

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepoCardData[]>(ADDITIONAL_REPOS);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('GitHub API unavailable');
        const data: GitHubApiRepo[] = await res.json();

        const targetNames = new Set(ADDITIONAL_REPOS.map((r) => r.name.toLowerCase()));
        const matched = data
          .filter((repo) => !repo.private && targetNames.has(repo.name.toLowerCase()))
          .map((repo) => {
            const fallback = ADDITIONAL_REPOS.find(
              (f) => f.name.toLowerCase() === repo.name.toLowerCase()
            );
            return {
              name: repo.name,
              html_url: repo.html_url,
              description: repo.description,
              language: repo.language,
              pushed_at: repo.pushed_at,
              topics: repo.topics ?? [],
              fallbackSummary: fallback?.fallbackSummary ?? '',
            };
          });

        if (matched.length > 0) {
          setRepos(matched);
          setIsLive(true);
        }
      } catch {
        // Silently fall back to verified cached metadata
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, []);

  return { repos, loading, isLive };
}

