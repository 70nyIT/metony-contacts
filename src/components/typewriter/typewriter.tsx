import React, { useEffect, useState } from "react";
import { TypewriterProps } from "./typewriter-types";

/**
 * Types and erases a list of phrases in a loop, with a blinking caret.
 * Pure timers, no animation library: the whole effect is one state machine driven by setTimeout.
 * Respects prefers-reduced-motion by rendering the first phrase statically.
 * @param props - phrases and timing configuration
 */
export function Typewriter({
  phrases,
  typeSpeed = 70,
  eraseSpeed = 35,
  holdTime = 1800,
  className = "",
}: TypewriterProps) {
  // Evaluated once: a user flipping the OS setting mid-session is rare enough to ignore
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [isErasing, setIsErasing] = useState(false);

  useEffect(() => {
    // Nothing to schedule: the static fallback needs no timers
    if (reducedMotion) return;

    const phrase = phrases[phraseIndex];
    let delay: number;
    let next: () => void;

    if (!isErasing && visibleChars < phrase.length) {
      // Typing phase: reveal one more character
      delay = typeSpeed;
      next = () => setVisibleChars((count) => count + 1);
    } else if (!isErasing) {
      // Phrase complete: hold it so it can actually be read, then start erasing
      delay = holdTime;
      next = () => setIsErasing(true);
    } else if (visibleChars > 0) {
      // Erasing phase: remove one character
      delay = eraseSpeed;
      next = () => setVisibleChars((count) => count - 1);
    } else {
      // Fully erased: move to the next phrase (wrapping) and start typing again
      delay = typeSpeed;
      next = () => {
        setIsErasing(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      };
    }

    const timer = window.setTimeout(next, delay);
    // Cleanup prevents a stale timer from firing after unmount or after the state already moved on
    return () => window.clearTimeout(timer);
  }, [reducedMotion, phrases, phraseIndex, visibleChars, isErasing, typeSpeed, eraseSpeed, holdTime]);

  const text = reducedMotion ? phrases[0] : phrases[phraseIndex].slice(0, visibleChars);

  return (
    // The animated text is aria-hidden and a screen-reader-only copy holds the stable headline,
    // otherwise assistive tech would announce every single typed character
    <span className={className}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">
        {text}
        {!reducedMotion && <span className="ml-0.5 inline-block w-[0.55ch] animate-blink bg-current align-[-0.1em] h-[1.1em]" />}
      </span>
    </span>
  );
}
