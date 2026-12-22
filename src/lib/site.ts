export type NavItem = {
  label: string;
  href: "/" | "/business-focuses" | "/contact";
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Business Focuses", href: "/business-focuses" },
  { label: "Contact Us", href: "/contact" },
];

export const site = {
  name: "IntentVale",
  tagline: "Where Intent Meets Performance.",
  description:
    "IntentVale is a performance marketing and lead generation company connecting advertisers and direct brands with relevant consumers through media buying, first-party email marketing, native advertising and consumer lead generation.",
  /**
   * PLACEHOLDER — real business contact details have not been provided.
   * Set these values once confirmed; components hide them while null.
   */
  contactEmail: null as string | null,
  location: null as string | null,
} as const;
