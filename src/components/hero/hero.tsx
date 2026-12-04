import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SOCIALS } from "../../data/socials";
import { TAGLINES } from "../../data/taglines";
import { Typewriter } from "../typewriter/typewriter";

/**
 * Top-of-page identity block: typewriter tagline, avatar, name, title, social links and short bio.
 * It is the first thing a visitor sees, so the role ("CTO & Co-founder at Fluidkey") lives here
 * rather than only further down the page.
 */
export function Hero() {
  return (
    <header className="flex flex-col items-center pt-16 text-center md:pt-24">
      {/* Terminal-style line above everything: sets the "builder" tone before any reading happens */}
      <p className="mb-8 h-6 font-mono text-sm text-indigo-300 md:text-base animate-fade-up">
        <span className="text-neutral-600">$ </span>
        <Typewriter phrases={TAGLINES} />
      </p>

      {/* Gradient ring is a wrapper (not a border) so the avatar can scale on hover without clipping it */}
      <div
        className="animate-fade-up rounded-full bg-gradient-to-tr from-indigo-400 via-fuchsia-400 to-amber-300 p-[3px] shadow-[0_0_60px_-10px_rgba(168,85,247,0.6)] transition duration-500 hover:scale-105"
        style={{ animationDelay: "100ms" }}
      >
        <img
          className="h-36 w-36 rounded-full border-4 border-neutral-950 object-cover md:h-44 md:w-44"
          src="/metony.png"
          alt="Antonio, aka MeTony"
        />
      </div>

      <h1
        className="mt-6 animate-fade-up bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl"
        style={{ animationDelay: "200ms" }}
      >
        metony.eth
      </h1>

      {/* Title pill: answers "what do you do?" before the visitor scrolls */}
      <p
        className="mt-3 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-300 backdrop-blur"
        style={{ animationDelay: "300ms" }}
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
        CTO &amp; Co-founder at <span className="font-semibold text-white">Fluidkey</span>
      </p>

      <nav
        aria-label="Social links"
        className="mt-6 flex animate-fade-up items-center gap-3"
        style={{ animationDelay: "400ms" }}
      >
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-300 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-white hover:shadow-[0_8px_24px_-8px_rgba(129,140,248,0.7)]"
          >
            <FontAwesomeIcon icon={social.icon} size="lg" />
          </a>
        ))}
      </nav>

      <p
        className="mt-8 max-w-xl animate-fade-up leading-relaxed text-neutral-400"
        style={{ animationDelay: "500ms" }}
      >
        Solidity developer and endless researcher with a strong engineering background. I love building in the
        blockchain space and leading research. Blending my love for technology with lessons learned from coaching
        basketball, I'm dedicated to creating scalable, secure and open systems.
      </p>
    </header>
  );
}
