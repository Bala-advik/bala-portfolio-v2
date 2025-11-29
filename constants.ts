import type {
  ExperienceItem,
  ProjectItem,
  SkillItem,
  SocialLink,
} from "./types";

export const HERO_CONTENT = {
  greeting: "Hey, I am Bala",
  headline:
    "A dedicated full-stack developer with a passion for crafting innovative and user-centric web applications.",
  subheadline:
    "I build accessible, pixel-perfect digital experiences for the web.",
};

export const SKILLS: SkillItem[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "SQL", category: "backend" },
  { name: "REST API", category: "backend" },
  { name: "Docker", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "GSAP", category: "frontend" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Tata Consultancy Services",
    role: "Software Engineer",
    period: "2021 - 2025",
    description: [
      "Developed user-friendly interfaces for ATM cashbox balancing and teller transactions using React JS, ensuring accurate cash calculations and streamlined workflows.",
      "Enhanced real-time functionality by implementing Context API for instant updates in Night Drop Utility notifications and log activity tables.",
    ],
  },
  {
    company: "Changepond Technologies",
    role: "Software Engineer",
    period: "2020 - 2021",
    description: [
      "Designed dynamic dashboard maps for truck movement tracking and route visualization using React JS, Google Maps API, and Material UI.",
      "Implemented real-time truck status updates with Firebase and optimized data filtering with AG-Grid for seamless user experience.",
    ],
  },
  {
    company: "Infoview Technologies",
    role: "Software Trainee",
    period: "2018 - 2020",
    description: [
      "Streamlined state management by implementing Redux and fixing critical bugs, improving application stability for the Cortex application.",
      "Developed automated workflows for electronic signatures and routing, enhancing operational efficiency in the CDDC application.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "E-Commerce Dashboard",
    description:
      "A comprehensive analytics dashboard for online retailers featuring real-time sales tracking, inventory management, and customer insights visualization.",
    tech: ["React", "D3.js", "Node.js", "PostgreSQL"],
    image: "https://picsum.photos/800/600?random=1",
  },
  {
    title: "TaskFlow Pro",
    description:
      "Collaborative project management tool allowing teams to organize workflows, assign tasks, and track progress with drag-and-drop Kanban boards.",
    tech: ["Next.js", "Tailwind", "Firebase", "TypeScript"],
    image: "https://picsum.photos/800/600?random=2",
  },
  {
    title: "HealthBeat",
    description:
      "A wellness tracking application integrating with wearable APIs to monitor heart rate, sleep patterns, and daily activity goals.",
    tech: ["React Native", "Express", "MongoDB", "Redux"],
    image: "https://picsum.photos/800/600?random=3",
  },
  {
    title: "FinVisio",
    description:
      "Financial visualization platform helping users understand their spending habits through interactive charts and predictive budgeting models.",
    tech: ["Vue.js", "Python", "Flask", "Chart.js"],
    image: "https://picsum.photos/800/600?random=4",
  },
];

export const SOCIALS: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/bala-advik-3b9947147/",
    icon: "Linkedin",
  },
  { name: "GitHub", url: "https://github.com/Bala-advik", icon: "Github" },
  { name: "Email", url: "murugunbalagb@gmail.com", icon: "Mail" },
];
