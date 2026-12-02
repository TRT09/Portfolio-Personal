export const siteUrl = "https://aryandub.vercel.app";

export const personal = {
  name: "Aryan Dubey",
  firstName: "Aryan",
  initials: "AD",
  role: "IT & Technology Professional",
  intro: "Aryan Dubey — Information Sciences & Technology, Penn State",
  headline: "From business problem to working solution.",
  description:
    "I connect how organizations operate with the technology that runs them. I've taken three products from problem definition to delivery — operational platforms for supply-chain and emergency management, and a native macOS app — so I understand both what the business needs and what it takes to build it.",
  seoTitle: "Aryan Dubey | IT & Technology Professional",
  seoDescription:
    "Aryan Dubey — Penn State Information Sciences & Technology. Bridges business operations and technology, with three products delivered end to end: supply-chain and emergency-operations platforms and a native macOS app.",
  education: {
    degree: "B.S. Information Sciences & Technology",
    school: "Penn State University",
  },
  email: "aryandub2022@gmail.com",
  github: "https://github.com/arydub-dev",
  githubHandle: "arydub-dev",
  linkedin: "https://www.linkedin.com/in/aryan-d-a3644222a/",
};

export type NavItem = { label: string; href: string; id: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const socials = [
  { label: "GitHub", href: personal.github, icon: "github" as const, external: true },
  { label: "LinkedIn", href: personal.linkedin, icon: "linkedin" as const, external: true },
  { label: "Email", href: `mailto:${personal.email}`, icon: "mail" as const, external: false },
];
