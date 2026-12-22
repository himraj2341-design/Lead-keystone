export type FocusVisualKind = "email" | "native" | "media" | "leads";

export type FocusPoint = {
  title: string;
  text: string;
};

export type Focus = {
  id: string;
  index: string;
  group: string;
  title: string;
  lead: string;
  body: string;
  points: FocusPoint[];
  layout: "split" | "ledger";
  visual?: FocusVisualKind;
  reverse?: boolean;
  note?: string;
};

export const focuses: Focus[] = [
  {
    id: "email-marketing",
    index: "01",
    group: "Channel",
    title: "First-Party Email Marketing",
    lead: "Email sent to consumers who have chosen to receive it remains one of the most direct and measurable ways to present an offer. We operate permission-based email programs in which relevance and respect for the subscriber are treated as the basis of performance.",
    body: "Each campaign is planned around a specific advertiser objective. Audiences are organized by declared interests and engagement history, messages are written for the segment that receives them, and results are assessed by the actions subscribers take after the email is opened.",
    points: [
      { title: "Permission-based engagement", text: "Messages go only to subscribers who have opted in, and every send includes a clear, functioning way to unsubscribe." },
      { title: "Relevant communication", text: "Offers are matched to each audience’s stated interests, so the content reads as useful information rather than an interruption." },
      { title: "Audience segmentation", text: "Segments are defined by interest, engagement and recency, allowing frequency and messaging to be calibrated for each group." },
      { title: "Campaign performance", text: "Opens and clicks are reviewed alongside downstream conversions, so decisions reflect business outcomes rather than surface engagement." },
      { title: "Advertiser-focused execution", text: "Creative, timing and targeting follow the advertiser’s approved messaging, brand guidelines and audience criteria." },
    ],
    layout: "split",
    visual: "email",
  },
  {
    id: "native-advertising",
    index: "02",
    group: "Channel",
    title: "Native Advertising",
    lead: "Native advertising places an advertiser’s message within the editorial and recommendation environments consumers already read. Units match the format of the surrounding page and are clearly labeled as sponsored.",
    body: "We use native primarily as a discovery channel: it reaches consumers while they are reading, comparing and open to new information. Contextual placement determines where a message appears; systematic creative testing determines what that message says and which landing experience follows.",
    points: [
      { title: "Native ad placements", text: "Sponsored units across content and recommendation networks, presented in formats consistent with the host environment." },
      { title: "Contextual relevance", text: "Placements are aligned with the subject matter consumers are engaging with, so the offer fits the context in which it appears." },
      { title: "Audience discovery", text: "Native campaigns surface new, responsive audience segments whose characteristics can inform targeting in other channels." },
      { title: "Creative testing", text: "Headlines, imagery and landing pages are tested in structured rounds to establish what drives action for each audience." },
      { title: "Conversion-oriented structure", text: "Campaigns are built and optimized toward the advertiser’s conversion event, not toward clicks or impressions." },
    ],
    layout: "split",
    visual: "native",
    reverse: true,
  },
  {
    id: "media-buying",
    index: "03",
    group: "Channel",
    title: "Performance Media Buying",
    lead: "Media buying is where strategy is converted into spend. We plan, purchase and manage paid media against a single standard: each allocation decision must be justified by its contribution to the advertiser’s defined outcome.",
    body: "Our approach combines planning rigor with daily campaign management. Measurement is configured and verified before launch, budgets are allocated against expected performance, and allocation is revisited on a fixed cadence as results accumulate.",
    points: [
      { title: "Strategic media planning", text: "Channel and inventory selection informed by audience behavior, advertiser objectives and realistic cost expectations." },
      { title: "Audience targeting", text: "Targeting defined by the customers an advertiser can serve, then narrowed as data shows which segments respond." },
      { title: "Campaign management", text: "Ongoing oversight of pacing, bids and placements to keep delivery on plan and responsive to market conditions." },
      { title: "Creative testing", text: "Controlled testing of messages, formats and calls to action to identify the strongest creative for each segment." },
      { title: "Budget optimization", text: "Spend is moved toward the channels, placements and audiences producing the strongest cost-adjusted results." },
      { title: "Conversion tracking", text: "Measurement built around agreed conversion events, so performance is visible, consistent and comparable across channels." },
      { title: "Continuous improvement", text: "Scheduled performance reviews that translate findings into specific, documented changes." },
    ],
    layout: "split",
    visual: "media",
  },
  {
    id: "lead-generation",
    index: "04",
    group: "Acquisition",
    title: "Consumer Lead Generation",
    lead: "Consumer lead generation introduces people who have requested information about a product or service to advertisers able to provide it. Our responsibility is to make that introduction appropriate for the consumer and commercially valuable for the advertiser.",
    body: "Programs are designed around a clearly expressed need — a loan inquiry, an insurance comparison, a request for a specific service. Advertiser requirements are built in from the outset, so the inquiries delivered match the products, coverage areas and eligibility criteria of the business receiving them.",
    points: [
      { title: "Consumer relevance", text: "Journeys and disclosures make clear what the consumer is requesting and how their information will be used." },
      { title: "Lead quality", text: "Quality criteria are agreed with the advertiser before launch and monitored for the life of the program." },
      { title: "Intent-driven acquisition", text: "Traffic is sourced from channels and placements where interest in the category has already been expressed." },
      { title: "Campaign optimization", text: "Sources, creative and journeys are refined using downstream advertiser feedback, not front-end volume alone." },
      { title: "Advertiser requirements", text: "Geographic, eligibility and product criteria are written into targeting and qualification from the first day." },
    ],
    layout: "split",
    visual: "leads",
    reverse: true,
  },
  {
    id: "personal-loans",
    index: "05",
    group: "Vertical",
    title: "Personal Loan Lead Generation",
    lead: "Personal lending is a core area of specialization for IntentVale. Consumers exploring personal financing generally have a defined purpose — consolidating existing debt, funding a significant purchase or covering an unplanned expense — and expect a clear, trustworthy path to suitable options.",
    body: "We help lending advertisers reach these consumers and route qualified inquiries to lenders whose products and criteria are a sensible fit. The consumer experience is designed to be transparent and pressure-free, which supports both responsible acquisition and stronger downstream performance for the lender.",
    points: [
      { title: "Reaching active borrowers", text: "Campaigns directed at consumers who are currently researching personal loan options." },
      { title: "Matching inquiries to lenders", text: "Qualified consumer inquiries introduced to lending advertisers whose products correspond to the request." },
      { title: "Audience targeting", text: "Targeting aligned with each lender’s audience profile, coverage area and eligibility requirements." },
      { title: "Lead quality and relevance", text: "Quality standards set jointly with the lender and reviewed against funded-loan feedback where available." },
      { title: "Consumer-first experience", text: "Plain-language journeys and disclosures that respect the consumer’s time and right to decide." },
    ],
    layout: "ledger",
    note: "IntentVale is a marketing company. We do not provide loans, approve applications or make credit decisions. All lending decisions are made solely by the lending advertisers.",
  },
  {
    id: "auto-insurance",
    index: "06",
    group: "Vertical",
    title: "Auto Insurance Lead Generation",
    lead: "Drivers shop for auto insurance at identifiable moments: a policy renewal, a new or used vehicle purchase, a relocation or a change in household. Each creates time-sensitive interest that insurance advertisers want to meet promptly.",
    body: "We build campaigns around these triggers, reaching drivers while they are actively comparing coverage and introducing relevant prospects to insurance carriers and distributors whose products and markets correspond to the request.",
    points: [
      { title: "Active coverage shoppers", text: "Campaigns centered on drivers who are researching or comparing auto insurance now." },
      { title: "Prospect-to-insurer matching", text: "Relevant prospects introduced to insurance advertisers suited to their location and coverage needs." },
      { title: "Trigger-based campaigns", text: "Messaging and timing organized around the real events that prompt drivers to shop." },
      { title: "Targeted acquisition", text: "Audience and geographic targeting aligned with each insurer’s licensed markets and requirements." },
    ],
    layout: "ledger",
    note: "IntentVale is not an insurance company, agency or broker. We do not quote, sell or bind policies; all coverage decisions are made by the insurance advertisers.",
  },
  {
    id: "financial-services",
    index: "07",
    group: "Vertical",
    title: "Financial Services Marketing",
    lead: "Financial services advertisers operate where trust, accuracy and compliance are fundamental. Their products often require explanation, and the consumers they want to reach tend to evaluate providers carefully before committing.",
    body: "We support these advertisers with coordinated programs across paid media, native discovery and permission-based email. Every campaign is executed within the advertiser’s approved language and disclosure requirements, and measured against the customer actions that matter to their business.",
    points: [
      { title: "Performance-led acquisition", text: "Programs measured against applications, accounts opened or customers acquired — not traffic." },
      { title: "Responsible presentation", text: "Offers presented in the advertiser’s approved language, with required disclosures in place." },
      { title: "Coordinated channels", text: "Media, native and email working together across the consumer’s research and decision stages." },
      { title: "Ongoing refinement", text: "Targeting and creative adjusted as results identify the audiences and messages that perform." },
    ],
    layout: "ledger",
  },
];
