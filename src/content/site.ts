export const personal = {
  name: "Aryan Dubey",
  initials: "AD",
  tagline: "Deploying software into complex operational environments",
  subheadline:
    "I work where messy organizational reality meets technical systems — understanding how teams operate, decomposing ambiguous problems, and delivering software that people trust enough to act on under real constraints.",
  education: {
    degree: "B.S. Information Sciences & Technology",
    school: "Pennsylvania State University",
  },
  email: "aryandub2022@gmail.com",
  github: "https://github.com/arydub-dev",
  linkedin: "https://www.linkedin.com/in/aryan-dubey-a3644222a/",
};

export type NavItem = { label: string; href: string; external?: boolean };

export const nav: NavItem[] = [
  { label: "How I Think", href: "#about" },
  { label: "Deployment", href: "#deployment" },
  { label: "Projects", href: "#projects" },
  { label: "Currently Building", href: "#building" },
  { label: "Principles", href: "#principles" },
  { label: "GitHub", href: personal.github, external: true },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: personal.github, icon: "github" as const },
  { label: "LinkedIn", href: personal.linkedin, icon: "linkedin" as const },
  { label: "Email", href: `mailto:${personal.email}`, icon: "mail" as const },
];
