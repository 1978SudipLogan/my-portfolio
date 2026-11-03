import type { SocialLink } from "./types";

/** Links with an empty `href` are not rendered anywhere on the site. */
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/1978SudipLogan", icon: "github", handle: "1978SudipLogan" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sudip-das-752934230",
    icon: "linkedin",
    handle: "sudip-das-752934230",
  },
];

export const activeSocials = socials.filter((s) => s.href.trim() !== "");
