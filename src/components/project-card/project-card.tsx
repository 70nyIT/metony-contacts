import React from "react";
import { Project } from "../../data/data-types";
import { SpotlightCard } from "../spotlight-card/spotlight-card";

/**
 * Card for a single past project. Presentational only: all content comes from the `project` prop
 * so the grid can be extended by editing data, never markup.
 * Uses SpotlightCard for the cursor-following glow and tilt shared with the featured card.
 * @param props - the project to render and the entry-animation delay (staggers cards as they appear)
 */
export function ProjectCard({ project, delayMs = 0 }: { project: Project; delayMs?: number }) {
  return (
    <SpotlightCard
      className="animate-fade-up rounded-2xl"
      innerClassName="flex flex-col p-6"
      glowColor="rgba(129,140,248,0.5)"
      tiltDegrees={5}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <img
        className="h-14 w-14 rounded-xl object-cover grayscale transition duration-500 group-hover:scale-110 group-hover:grayscale-0"
        src={project.logo}
        alt={`${project.name} logo`}
      />
      <h3 className="mt-4 text-lg font-bold leading-snug">{project.name}</h3>
      {/* flex-grow pins the link to the card bottom so links align across cards of different text length */}
      <p className="mt-2 flex-grow text-sm leading-relaxed text-neutral-400">{project.description}</p>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-300 transition group-hover:text-indigo-200"
      >
        {project.cta}
        {/* Arrow nudges right on card hover: a small affordance that the whole card leads somewhere */}
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
          &rarr;
        </span>
      </a>
    </SpotlightCard>
  );
}
