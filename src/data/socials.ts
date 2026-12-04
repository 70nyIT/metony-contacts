import { faGithub, faTelegram, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { SocialLink } from "./data-types";
import { faFarcaster } from "./farcaster-icon";

/**
 * Ordered list of contact links shown under the name.
 * Order is deliberate and reflects what I actually want people to use:
 * GitHub first (the work), then X, then Telegram, and Farcaster last.
 */
export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/70nyIT", icon: faGithub },
  { label: "X", href: "https://twitter.com/0xMeTony", icon: faXTwitter },
  { label: "Telegram", href: "https://t.me/t0nIT", icon: faTelegram },
  { label: "Farcaster", href: "https://warpcast.com/metony", icon: faFarcaster },
];
