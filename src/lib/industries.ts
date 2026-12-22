export type Industry = {
  name: string;
  /** One-line summary used on the Home page. */
  short: string;
  /** Fuller explanation used on the Business Focuses page. */
  long: string;
};

export const industries: Industry[] = [
  {
    name: "Personal Finance",
    short: "Credit, savings and money-management products that consumers choose through careful comparison.",
    long: "Consumers selecting a credit card, a savings product, a credit-improvement service or a budgeting tool typically compare several options before acting. We help personal finance advertisers reach these consumers at the point of comparison with accurate, clearly presented offers.",
  },
  {
    name: "Lending and Personal Loans",
    short: "Consumers researching personal financing, introduced to lenders whose criteria fit their needs.",
    long: "Personal loan seekers usually begin with a defined need and a short decision window. We build programs that introduce these consumers to lending advertisers whose products, coverage areas and eligibility criteria are a sensible match. IntentVale does not lend or make credit decisions.",
  },
  {
    name: "Auto Insurance",
    short: "Drivers comparing coverage at renewal, after a vehicle purchase or following a life change.",
    long: "Auto insurance shopping clusters around specific triggers: a policy renewal, a vehicle purchase, a relocation or a change in household. We concentrate campaigns on these moments and connect interested drivers with insurance advertisers. IntentVale is not an insurer and does not quote or bind coverage.",
  },
  {
    name: "Financial Services",
    short: "Providers whose products demand clarity, accuracy and a high standard of trust.",
    long: "Banking, wealth, debt-resolution and other financial services providers need acquisition that respects regulatory expectations and their own brand standards. We build targeted programs around each provider’s approved messaging, disclosures and audience requirements.",
  },
  {
    name: "Consumer-Focused Brands",
    short: "Direct brands seeking accountable, performance-based customer growth.",
    long: "Direct-to-consumer and consumer-facing brands benefit from the discipline we apply in financial categories: audiences selected for fit, creative tested continuously and budget directed toward the channels that produce customers rather than traffic alone.",
  },
];
