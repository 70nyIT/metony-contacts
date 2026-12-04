/**
 * Props of the Typewriter component.
 */
export interface TypewriterProps {
  /** Phrases to type and erase in order, looping forever. The first is the reduced-motion fallback */
  phrases: string[];
  /** Milliseconds per typed character */
  typeSpeed?: number;
  /** Milliseconds per erased character (faster than typing feels natural) */
  eraseSpeed?: number;
  /** Milliseconds to hold a fully typed phrase before erasing */
  holdTime?: number;
  /** Extra classes applied to the wrapping element */
  className?: string;
}
