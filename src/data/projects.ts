import { Project } from "./data-types";

/**
 * The current role (CTO and co-founder), rendered as the featured card at the top of the page.
 * Separate from PAST_PROJECTS so it can be styled as the headline fact about me right now.
 */
export const CURRENT_ROLE: Project = {
  name: "Fluidkey",
  description:
    "I'm the CTO and a co-founder of Fluidkey, building private and secure onchain payments on top of stealth addresses and Smart Accounts.",
  logo: "/imgs/fluidkey-logo.png",
  href: "https://www.fluidkey.com",
  cta: "Visit fluidkey.com",
};

/**
 * Previous projects and achievements, newest relevance first.
 * Stealth Safe is intentionally absent: it grew into Fluidkey and lives in CURRENT_ROLE.
 */
export const PAST_PROJECTS: Project[] = [
  {
    name: "Daolize",
    description: "Social feeds co-creation for NFT communities in a permissionless environment.",
    logo: "/imgs/daolize-logo.jpg",
    href: "https://daolize.com",
    cta: "Find out more",
  },
  {
    name: "Webflow AWS",
    description:
      "An out-of-the-box tool written in Python to deploy your Webflow static website on AWS with a serverless architecture.",
    logo: "/imgs/webflow-aws-logo.png",
    href: "https://github.com/odfdata/webflow-aws",
    cta: "View on GitHub",
  },
  {
    name: "Reducing Water Footprint: More Crop per Drop",
    description:
      "Master thesis for my Engineering studies, published on Nature. It shows we don't need extra land to feed up to 20B people on this planet.",
    logo: "/imgs/thesis-logo.png",
    href: "http://rdcu.be/yafR",
    cta: "Read the paper",
  },
];
