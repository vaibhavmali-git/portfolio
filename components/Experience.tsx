"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { experiences } from "@/data/experiences";
import { ExperienceCard } from "./ui/ExperienceCard";
import { Education } from "./Education";
import type { Experience as ExperienceItem } from "@/types";

// Group consecutive roles at the same company into one card.
const companyGroups = experiences.reduce<{ company: string; roles: ExperienceItem[] }[]>(
  (groups, exp) => {
    const last = groups[groups.length - 1];
    if (last && last.company === exp.company) {
      last.roles.push(exp);
    } else {
      groups.push({ company: exp.company, roles: [exp] });
    }
    return groups;
  },
  [],
);

export function Experience() {
  const [activeTab, setActiveTab] = useState<"experience" | "education">(
    "experience",
  );

  const tabs = [
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
  ] as const;

  return (
    <section id="experience" className="space-y-8 scroll-mt-20">
      <div className="w-full">
        <div className="surface flex w-full p-1.5 rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative flex-1 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 z-10 outline-none cursor-pointer text-center
                ${
                  activeTab === tab.id
                    ? "text-neutral-900 dark:text-neutral-100"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300"
                }
              `}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-tab-bg"
                  className="absolute inset-0 bg-white dark:bg-white/8 rounded-lg shadow-sm border border-neutral-200/80 dark:border-transparent"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        {activeTab === "experience" ? (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="space-y-2 mb-6">
              <h2 className="font-semibold text-neutral-900 dark:text-neutral-200 uppercase font-fraunces text-lg">
                WORK EXPERIENCE
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm   tracking-tight leading-none font-medium">
                Recent positions:
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {companyGroups.map((group) => (
                <ExperienceCard
                  key={group.company}
                  company={group.company}
                  roles={group.roles}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="education"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Education />
          </motion.div>
        )}
      </div>
    </section>
  );
}
