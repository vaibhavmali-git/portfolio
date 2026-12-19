"use client";
import React from "react";
import { Experience } from "@/types";

interface ExperienceCardProps {
  company: string;
  roles: Experience[];
}

export function ExperienceCard({ company, roles }: ExperienceCardProps) {
  const hasMultipleRoles = roles.length > 1;

  return (
    <article className="surface rounded-xl p-4 sm:p-6">
      <header>
        <div className="min-w-0">
          <h3 className="text-base sm:text-[17px] font-medium text-neutral-900 dark:text-neutral-100 leading-tight tracking-tight">
            {company}
          </h3>
          <p className="text-xs sm:text-[13px] text-neutral-500 dark:text-neutral-400 mt-0.5">
            {roles[0].location}
          </p>
        </div>
      </header>

      <div className="mt-4 sm:mt-5 space-y-5">
        {roles.map((role, idx) => (
          <section
            key={role.id}
            className={`relative ${hasMultipleRoles ? "pl-5" : ""}`}
          >
            {hasMultipleRoles && (
              <>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[7px] h-2 w-2 rounded-full ${
                    idx === 0
                      ? "bg-[#db775b]"
                      : "border-[1.5px] border-[#db775b] bg-transparent"
                  }`}
                />
                {idx < roles.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[3.5px] top-5 -bottom-5 w-px bg-neutral-300/80 dark:bg-neutral-700"
                  />
                )}
              </>
            )}

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <p className="text-sm sm:text-[15px] text-neutral-900 dark:text-neutral-100">
                <span className="font-medium">{role.role}</span>
                <span className="text-neutral-400 dark:text-neutral-600 mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm">
                  {role.type}
                </span>
              </p>

              <span className="inline-flex items-center px-2 py-1 text-[10px] sm:text-[11px] font-medium rounded-[0.5rem] border uppercase bg-neutral-50 text-neutral-700 border-neutral-200 dark:bg-white/5 dark:text-neutral-300 dark:border-transparent">
                {role.period}
              </span>
            </div>

            <ul className="mt-3 space-y-1.5 text-[13px] sm:text-sm text-neutral-700 dark:text-neutral-300">
              {role.highlights.map((highlight, i) => (
                <li key={i} className="flex gap-2 leading-relaxed">
                  <span className="text-[#db775b] flex-shrink-0 -mt-[5px] sm:-mt-[2px] text-lg sm:text-base">
                    •
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
