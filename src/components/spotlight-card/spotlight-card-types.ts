import { CSSProperties, ReactNode } from "react";

/**
 * Props of the SpotlightCard component.
 */
export interface SpotlightCardProps {
  /** Card content, rendered inside the masked inner surface */
  children: ReactNode;
  /** Classes for the outer wrapper (spacing, rounding, animation). Rounding is inherited by the inner layers */
  className?: string;
  /** Classes for the inner surface (padding, layout) */
  innerClassName?: string;
  /** CSS color of the cursor-following glow, on the border and inside the card */
  glowColor?: string;
  /** Maximum tilt in degrees on each axis. 0 disables the 3D tilt */
  tiltDegrees?: number;
  /** Inline style for the outer wrapper, e.g. an animation-delay for staggered reveals */
  style?: CSSProperties;
}
