import React from "react";
import { Hero } from "./components/hero/hero";
import { CurrentRole } from "./components/current-role/current-role";
import { PastProjects } from "./components/past-projects/past-projects";

/**
 * Root of the metony.lol landing page.
 * Kept to pure composition: every section owns its own markup and data.
 */
function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-950 text-neutral-100 antialiased">
      {/* Aurora blobs drift slowly behind the content; pointer-events-none so they never block clicks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[48rem] -translate-x-1/2 animate-drift rounded-full bg-indigo-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 animate-drift rounded-full bg-fuchsia-600/15 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-2/3 h-96 w-96 animate-drift rounded-full bg-sky-600/10 blur-3xl"
        style={{ animationDelay: "-9s" }}
      />

      {/* Faint grid fades out toward the bottom so it adds depth to the hero without cluttering the cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
        }}
      />

      <main className="relative mx-auto max-w-3xl px-5 pb-20">
        <Hero />
        <CurrentRole />
        <PastProjects />
      </main>

      <footer className="relative pb-10 text-center text-xs text-neutral-600">metony.lol</footer>
    </div>
  );
}

export default App;
