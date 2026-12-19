import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 0,
    role: "Software Developer",
    company: "Navtech",
    location: "Hyderabad, India",
    period: "Sep 2026 - Present",
    type: "Full-time",
    highlights: [
      "Work on client products across a NestJS, Prisma, and PostgreSQL backend, a Next.js admin panel, and React Native apps for iOS and Android.",
      "Hardened authentication on an IoT device platform: made one-time-code login safe under concurrent requests using atomic updates and Postgres advisory locks, and added server-side sessions with refresh-token rotation and reuse detection.",
      "Built Postgres-backed rate limiting shared across API instances with no new dependency, and an append-only admin audit log enforced by a database trigger.",
      "Kept older app versions working through API and schema changes by running new and deprecated login routes side by side and writing backward-compatible migrations.",
      "Built background Bluetooth connectivity for iOS and Android, with automatic reconnects in under a second after a device reset in client QA.",
      "Cut idle re-renders on a busy device screen from 131 to 1 by adding an opt-in value-only mode to a shared Bluetooth hook.",
      "Built an in-app quotation flow for a solar customer app, with OTP acceptance, a terms consent gate, and a PDF viewer that caches only valid files and clears them at logout."
    ]
  },
  {
    id: 1,
    role: "Software Developer",
    company: "QuadB Technologies",
    location: "Remote",
    period: "Nov 2024 - Feb 2026",
    type: "Full-time",
    highlights: [
      "Worked across frontend and backend on live applications including DFinance (Web3), Clans (mobile + backend), and BlockseBlock (LMS), contributing to feature development, integrations, and platform stability.",
      "Led frontend development for the Clans mobile app, building campaign flows, wallet onboarding, leaderboards, and profile screens in React Native + TypeScript, and resolved a critical Twitter/X OAuth issue by implementing server-side token refresh.",
      "Built and maintained React and React Native (Expo) interfaces using Redux Toolkit, focusing on reliable async flows, loading/error states, and clean UX.",
      "Improved backend performance by adding Redis caching and request rate limiting, reducing redundant database calls by roughly 3–4×.",
      "Integrated a React frontend with Rust canisters on the Internet Computer for DFinance, handling async blockchain calls, optimistic UI updates, and close coordination with backend engineers to align APIs."
    ]
  },
  {
    id: 2,
    role: "React JS Intern",
    company: "QuadB Technologies",
    location: "Remote",
    period: "May 2024 - Nov 2024",
    type: "Internship",
    highlights: [
  "Worked on a DeFi web platform, building and refining user-facing features using React, Redux Toolkit, Tailwind CSS, and SCSS.",
  "Implemented and maintained a global dark mode using Redux Toolkit, improving accessibility and visual consistency across the application while refactoring components for better responsiveness.",
  "Participated in code reviews and team discussions, contributing UI fixes and learning team standards that reduced recurring interface issues."
]

  }
];