import React from "react";
import { PAST_PROJECTS } from "../../data/projects";
import { ProjectCard } from "../project-card/project-card";

/**
 * "Previously" section: responsive grid of past projects and achievements.
 * One column on mobile, two from the md breakpoint, so cards never get too narrow to read.
 */
export function PastProjects() {
  return (
    <section aria-labelledby="previously-heading" className="mt-16">
      <h2 id="previously-heading" className="mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-500">
        Previously
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PAST_PROJECTS.map((project, index) => (
          // Staggered delay (starting after the Now card) makes cards cascade in rather than pop all at once
          <ProjectCard key={project.name} project={project} delayMs={800 + index * 120} />
        ))}
      </div>
    </section>
  );
}
