import React from "react";
import { CURRENT_ROLE } from "../../data/projects";
import { SpotlightCard } from "../spotlight-card/spotlight-card";

/**
 * Featured card for what I'm doing right now (CTO & Co-founder at Fluidkey).
 * Visually heavier than the past-project cards on purpose: it is the main call to action of the page.
 * Built on SpotlightCard so it reacts to the cursor, with extra "live" cues (pulsing ring, floating logo, shimmer CTA).
 */
export function CurrentRole() {
  return (
    <section aria-labelledby="now-heading" className="mt-16 animate-fade-up" style={{ animationDelay: "600ms" }}>
      <h2 id="now-heading" className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-neutral-500">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Now
      </h2>

      <SpotlightCard
        className="rounded-3xl"
        innerClassName="flex flex-col items-start gap-6 p-6 md:flex-row md:items-center md:p-8"
        glowColor="rgba(168,85,247,0.6)"
        tiltDegrees={3}
      >
        {/* Static ambient tint so the card feels lit even before the cursor arrives */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"
        />

        {/* Logo with an outward pulse ring: the pulse says "this is current", the float adds life.
            The wrapper has a FIXED size equal to the logo, so the ring (inset-0) hugs the icon instead of
            stretching over the whole row. The img is `block` to remove the inline baseline gap below it */}
        <div className="relative h-20 w-20 shrink-0">
          <span aria-hidden="true" className="absolute inset-0 animate-ping-slow rounded-2xl bg-indigo-400/40" />
          <img
            className="relative block h-20 w-20 animate-float rounded-2xl object-cover shadow-lg shadow-indigo-500/30"
            src={CURRENT_ROLE.logo}
            alt={`${CURRENT_ROLE.name} logo`}
          />
        </div>

        <div className="relative flex-1">
          <h3 className="text-2xl font-bold">
            CTO &amp; Co-founder, <span className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">{CURRENT_ROLE.name}</span>
          </h3>
          <p className="mt-2 leading-relaxed text-neutral-400">{CURRENT_ROLE.description}</p>
        </div>

        {/* overflow-hidden clips the shimmer band to the button's pill shape */}
        <a
          href={CURRENT_ROLE.href}
          target="_blank"
          rel="noopener noreferrer"
          className="relative shrink-0 overflow-hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-neutral-950 transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_-4px_rgba(255,255,255,0.6)]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent"
          />
          <span className="relative">{CURRENT_ROLE.cta}</span>
        </a>
      </SpotlightCard>
    </section>
  );
}
