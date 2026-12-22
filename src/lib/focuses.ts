export type FocusPoint = { title: string; text: string };

export type Focus = {
  id: string;
  /** Short name for menus and the arch. */
  navLabel: string;
  kind: "service" | "category";
  title: string;
  lead: string;
  body: string;
  points: FocusPoint[];
  /** What Lead Keystone does not do in this category. */
  note?: string;
};

export const focuses: Focus[] = [
  {
    id: "email-marketing",
    navLabel: "First-party email",
    kind: "service",
    title: "First-party email marketing",
    lead: "Email works when the person opening it asked to hear from you. Our campaigns go to people who have given permission, and we plan each send so that they are glad they did.",
    body: "Before writing anything, we settle who the offer suits and what we want them to do next. The message, the timing and the page behind the link all follow from that answer.",
    points: [
      { title: "Permission first", text: "Recipients have opted in, and every message carries a working unsubscribe link." },
      { title: "Messages people can use", text: "We say what the offer is, who it is for and what happens after the click." },
      { title: "Sensible segments", text: "Stated interests and recent engagement decide who receives an offer and how often." },
      { title: "Results past the open", text: "We follow a campaign through to the inquiry or application it was meant to produce." },
      { title: "Your approvals, respected", text: "Copy, subject lines and disclosures run as the advertiser signed them off." },
    ],
  },
  {
    id: "native-advertising",
    navLabel: "Native ads",
    kind: "service",
    title: "Native advertising",
    lead: "Some offers need a paragraph, not a banner. Native placements give a product room to be explained, beside the articles people are already reading and clearly marked as sponsored.",
    body: "This makes native a good fit for loans, insurance and other products people like to read up on. It also shows us which explanations hold attention, which improves the advertiser’s other channels.",
    points: [
      { title: "Placements that fit the page", text: "Formats match the publication around them and carry a clear sponsored label." },
      { title: "Context that makes sense", text: "An offer appears next to subjects that a likely customer would be reading about." },
      { title: "New audiences", text: "Reader response points to groups the advertiser may not have thought to target." },
      { title: "Creative put to the test", text: "We run several headlines, images and page openings, then keep the ones that earn their place." },
      { title: "A clear next step", text: "Each article or landing page leads to one action, such as requesting a quote." },
    ],
  },
  {
    id: "media-buying",
    navLabel: "Media buying",
    kind: "service",
    title: "Performance media buying",
    lead: "We buy media the way a careful owner would spend their own money: start with a plan, test at a modest budget, and put more behind the things that work.",
    body: "The advertiser’s target cost sets the limits. Within them, we choose where to run, watch delivery closely and explain any significant change in spend.",
    points: [
      { title: "Media planning", text: "A written plan covers channels, budgets and the result each one is expected to deliver." },
      { title: "Audience targeting", text: "We begin with the customers you can accept, by location, need and eligibility." },
      { title: "Campaign management", text: "Bids, pacing and placements are watched while campaigns run and corrected when they drift." },
      { title: "Creative testing", text: "Tests change one thing at a time, so we know what caused the difference." },
      { title: "Budget optimization", text: "Money moves out of weak placements and into the ones producing customers." },
      { title: "Conversion tracking", text: "We check that tracking works before launch, so both sides trust the numbers." },
      { title: "Steady improvement", text: "What we learn in one round decides what we try in the next." },
    ],
  },
  {
    id: "lead-generation",
    navLabel: "Lead generation",
    kind: "service",
    title: "Consumer lead generation",
    lead: "A good lead is a person who wants to hear from you and whom you are able to help. We build programs that look for both.",
    body: "Someone compares options, answers a few plain questions and asks to be contacted. We pass on inquiries that fit the advertiser’s criteria, and we use what the sales team learns to improve the ones that follow.",
    points: [
      { title: "Real interest", text: "People come forward because they are looking into a product or service." },
      { title: "An agreed standard", text: "You tell us what counts as a good lead, and we write it down before launch." },
      { title: "Honest forms", text: "People can see what they are requesting and who may contact them." },
      { title: "Feedback that changes things", text: "When a source sends poor inquiries, we fix it or stop using it." },
      { title: "Your requirements", text: "States served, product limits and eligibility rules shape the program from the start." },
    ],
  },
  {
    id: "personal-loans",
    navLabel: "Personal loans",
    kind: "category",
    title: "Personal loan lead generation",
    lead: "People look for a personal loan for practical reasons: to combine debts, repair a roof or cover a bill that could not wait. They want to know where they stand, quickly and without pressure.",
    body: "We reach people while they are weighing up those options and introduce them to lenders whose loans could suit them. Clear expectations help everyone. Borrowers know what they are asking for, and lenders speak to people who meant to get in touch.",
    points: [
      { title: "Timely reach", text: "Campaigns appear where people research borrowing and compare lenders." },
      { title: "A sensible introduction", text: "Loan purpose, amount and location help decide which lender receives an inquiry." },
      { title: "Lender criteria", text: "Targeting reflects the states a lender serves and the borrowers it can consider." },
      { title: "Quality over quantity", text: "Lender feedback tells us which sources bring suitable applicants." },
      { title: "Fair treatment", text: "We use plain wording and never suggest that approval is guaranteed." },
    ],
    note: "Lead Keystone does not offer loans, approve applications or make credit decisions. Those decisions belong to the lender.",
  },
  {
    id: "auto-insurance",
    navLabel: "Auto insurance",
    kind: "category",
    title: "Auto insurance lead generation",
    lead: "Few people think about car insurance until something changes. The renewal goes up, a new car arrives, a teenager starts driving. That is when a quote is welcome.",
    body: "We plan campaigns around those moments and introduce drivers who want to compare coverage to insurance advertisers that write policies where they live.",
    points: [
      { title: "Drivers ready to compare", text: "We look for people who are shopping now, not those with a passing interest." },
      { title: "The right insurer", text: "Location, vehicle and coverage needs guide each introduction." },
      { title: "Moments that matter", text: "Messages speak to the renewal, move or purchase that started the search." },
      { title: "State-by-state control", text: "Campaigns run only in the areas an insurer wants to grow." },
    ],
    note: "Lead Keystone is not an insurance company, agency or broker. We do not quote, sell or issue policies.",
  },
  {
    id: "financial-services",
    navLabel: "Financial services",
    kind: "category",
    title: "Financial services marketing",
    lead: "Choosing where to keep, borrow or manage money is a serious decision. People take their time over it, and careless advertising loses them.",
    body: "We help financial companies explain their products accurately and reach people who have a reason to consider them. Email, native and paid media can run separately or as one plan, always within the wording the advertiser has approved.",
    points: [
      { title: "Goals tied to customers", text: "We plan around accounts opened, applications started or consultations booked." },
      { title: "Careful wording", text: "Terms and disclosures are easy to find, and claims stay within approved copy." },
      { title: "Channels that support each other", text: "An article can introduce a product that an email later explains in detail." },
      { title: "Room to adjust", text: "Offers, rates and priorities change, so campaigns are built to be updated." },
    ],
  },
];
