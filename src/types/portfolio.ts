export interface BookTheme {
  coverGradient: string;
  spineColor: string;
  accentColor: string;
  foilColor: string;
  romanNumeral: string;
  chapterLabel: string;
}

export interface ProjectArchitectureNode {
  layer: string;
  detail: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  repoName: string;
  repoUrl: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  solution: string;
  disclaimer?: string;
  technologies: string[];
  features: string[];
  architecture: ProjectArchitectureNode[];
  highlights: string[];
  screenshots: {
    url: string;
    caption: string;
  }[];
  bookTheme: BookTheme;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  program: string;
  note?: string;
}

export interface GitHubRepoCardData {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  topics?: string[];
  fallbackSummary: string;
}

