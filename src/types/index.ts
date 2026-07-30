export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
  image?: string;
  /** Shown in the "Selected work" index on the home page. */
  featured?: boolean;
}

export interface Job {
  company: string;
  role: string;
  location: string;
  duration: string;
  achievements: string[];
  /** Optional phrase inside the first achievement to mark with the highlight sweep. */
  highlight?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Fact {
  label: string;
  value: string;
}
