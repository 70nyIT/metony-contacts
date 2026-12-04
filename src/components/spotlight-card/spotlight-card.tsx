import React, { useRef } from "react";
import { SpotlightCardProps } from "./spotlight-card-types";

/**
 * Card with a glow that follows the cursor, on both the 1px border and the inner surface,
 * plus an optional subtle 3D tilt toward the pointer.
 * All pointer tracking writes CSS variables straight to the DOM node instead of React state:
 * mousemove fires dozens of times per second and re-rendering on each would be wasteful.
 * @param props - content, styling hooks and effect configuration
 */
export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  glowColor = "rgba(129,140,248,0.55)",
  tiltDegrees = 6,
  style,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  /** Updates the glow position and tilt from the pointer position inside the card. */
  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    // Pointer position relative to the card, so the gradient center tracks the cursor exactly
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);

    // Skip tilt for users who asked for less motion; the glow alone is a gentle enough effect
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (tiltDegrees > 0 && !reduceMotion) {
      // Y-axis rotation follows horizontal pointer movement; X-axis is inverted so the card leans toward the cursor
      card.style.setProperty("--ry", `${(x / rect.width - 0.5) * tiltDegrees * 2}deg`);
      card.style.setProperty("--rx", `${(y / rect.height - 0.5) * -tiltDegrees * 2}deg`);
    }
  };

  /** Eases the card back to flat when the pointer leaves, instead of freezing mid-tilt. */
  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transform: "perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        transition: "transform 200ms ease-out",
        willChange: "transform",
      }}
      // p-px leaves a 1px gutter: the glow layer below shows through it and reads as a lit border
      className={`group relative bg-white/10 p-px ${className}`}
    >
      {/* Border glow: sits behind the inner surface, so only the 1px gutter is visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), ${glowColor}, transparent 70%)` }}
      />

      {/* Surface: only paints the background and clips decorative children (glows, blurs) to the rounded shape.
          It deliberately carries no layout classes, those belong to the content wrapper below */}
      <div className="relative h-full overflow-hidden rounded-[inherit] bg-neutral-900">
        {/* Surface glow: a softer, wider version of the same light, kept under the content via pointer-events-none */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), ${glowColor.replace(/[\d.]+\)$/, "0.14)")}, transparent 70%)` }}
        />
        {/* Content wrapper: innerClassName (flex, padding, gap...) must apply HERE, because this is the
            element that actually parents the children. Applying it to the surface above would leave
            the children stacked as plain blocks, which is exactly the bug this structure fixes */}
        <div className={`relative h-full ${innerClassName}`}>{children}</div>
      </div>
    </div>
  );
}
