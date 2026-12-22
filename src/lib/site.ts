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
  name: "Lead Keystone",
  tagline: "Lead generation, built to bear weight.",
  description:
    "Lead Keystone is a performance marketing and lead generation company. We bring lenders, insurers, financial services companies and consumer brands together with people who are looking for what they sell.",
  /** PLACEHOLDER: set once the client confirms an address. Hidden while null. */
  contactEmail: null as string | null,
} as const;
