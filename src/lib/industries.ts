export type Industry = {
  name: string;
  /** Used on the Home page. */
  short: string;
  /** Used on the Business Focuses page. */
  long: string;
};

export const industries: Industry[] = [
  {
    name: "Personal finance",
    short: "For people choosing a card, a savings account or a better way to budget.",
    long: "Cards, savings accounts, credit tools and budgeting apps all compete for a place in someone’s routine. We help these companies explain what makes their product worth switching to.",
  },
  {
    name: "Personal lending",
    short: "For borrowers with a purpose in mind and lenders able to help.",
    long: "Lenders need inquiries from people they can serve. We introduce borrowers according to where they live, what they need the money for and the criteria each lender has set.",
  },
  {
    name: "Auto insurance",
    short: "For drivers whose renewal, car or address has just changed.",
    long: "Insurers want to be considered at the moment a driver decides to shop around. We plan campaigns by state and by the event that prompts the search.",
  },
  {
    name: "Financial services",
    short: "For companies whose products deserve a proper explanation.",
    long: "Banks and other financial companies have complex products and strict rules on how to describe them. We work within approved wording and give people enough detail to decide.",
  },
  {
    name: "Consumer brands",
    short: "For brands that sell direct and need each sale to pay its way.",
    long: "Brands that sell directly to customers feel every rise in advertising cost. We test offers and audiences on small budgets, then grow the ones that bring in buyers at a workable price.",
  },
];
