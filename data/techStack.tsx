import { TechStackItem } from '@/types';

const TechIcon = ({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => (
  <img 
    src={src} 
    alt={alt} 
    className={`w-4 h-4 object-contain ${className}`} 
    loading="lazy"
  />
);

export const techStack: TechStackItem[] = [
  // --- Frontend & Mobile ---
  {
    name: "JavaScript",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
  },
  {
    name: "TypeScript",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" />
  },
  {
    name: "React",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
  },
  {
    name: "Next.js",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" className="dark:invert" />
  },
  {
    name: "React Native",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React Native" />
  },
  {
    name: "Expo",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/expo/expo-original.svg" alt="Expo" className="dark:invert" />
  },
  {
    name: "Redux",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" alt="Redux" />
  },
  {
    name: "Tailwind",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" />
  },
  {
    name: "Framer Motion",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/motion/motion-original.svg" alt="Framer Motion" className="dark:invert" />
  },

  // --- Backend & Database ---
  {
    name: "Node.js",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
  },
  {
    name: "NestJS",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" alt="NestJS" />
  },
  {
    name: "Express",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" className="dark:invert" />
  },
  {
    name: "PostgreSQL",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" />
  },
  {
    name: "Prisma",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" alt="Prisma" className="dark:invert" />
  },
  {
    name: "MongoDB",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" />
  },
  {
    name: "Redis",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" alt="Redis" />
  },
  {
    name: "Firebase",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" />
  },

  // --- DevOps, Testing & Tools ---
  {
    name: "Docker",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" />
  },
  {
    name: "AWS",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain.svg" alt="AWS" />
  },
  {
    name: "GitHub Actions",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg" alt="GitHub Actions" />
  },
  {
    name: "Git",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" />
  },
  {
    name: "Jest",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" alt="Jest" />
  },
  {
    name: "Postman",
    icon: <TechIcon src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" alt="Postman" />
  },
];
