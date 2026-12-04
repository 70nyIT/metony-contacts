import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

/**
 * A single outbound contact/social link rendered as an icon button in the hero.
 * Kept data-driven so adding a network never requires touching the markup.
 */
export interface SocialLink {
  /** Accessible name announced by screen readers (icons alone carry no text) */
  label: string;
  /** Absolute URL the icon button points to */
  href: string;
  /** FontAwesome icon definition drawn inside the button */
  icon: IconDefinition;
}

/**
 * A project or achievement shown as a card in the "Previously" grid.
 * The same shape also feeds the featured "Now" card so both stay visually consistent.
 */
export interface Project {
  /** Display name of the project */
  name: string;
  /** Short pitch, one or two sentences */
  description: string;
  /** Path (under /public) of the square logo image */
  logo: string;
  /** Absolute URL opened by the call-to-action link */
  href: string;
  /** Text of the call-to-action link */
  cta: string;
}
