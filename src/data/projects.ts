import { Project } from '@/types';
import projectsData from './projects.json';

export const projects = projectsData as Project[];

/** Projects shown in the "Selected work" index, in display order. */
export const featuredTitles = [
  'Job Board Application',
  'BuildSync',
  'Vita - Todo List',
  'Emergency Room Triaging Simulation',
  'Music Emotion Detection Platform',
];

/** Shorter labels for the work index — the JSON titles are wordy in display type. */
const displayTitles: Record<string, string> = {
  'Vita - Todo List': 'Vita — Todo List',
  'Emergency Room Triaging Simulation': 'ER Triaging Simulation',
  'Music Emotion Detection Platform': 'Music Emotion Detection',
};

export interface WorkItem {
  key: string;
  title: string;
  stack: string;
  href: string;
  image: string;
}

/** Where a project row links: the live site if there is one, else the repo. */
const linkFor = (p: Project) => p.liveLink ?? p.githubLink ?? '#';

export const featuredWork: WorkItem[] = featuredTitles
  .map((title) => projects.find((p) => p.title === title))
  .filter((p): p is Project => Boolean(p))
  .map((p) => ({
    key: p.title,
    title: displayTitles[p.title] ?? p.title,
    stack: p.techStack.slice(0, 3).join(' · '),
    href: linkFor(p),
    image: p.image ?? '/images/project1.jpg',
  }));
