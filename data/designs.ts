/**
 * Graphic design gallery, shown in groups.
 * 1. Put each image in public/designs/ (JPG, PNG or WebP, ideally 1600px on the long side).
 * 2. Add an entry to the right group below. The section appears as soon as a group has items.
 *
 * Planned pieces: set `comingSoon: true` and leave `src` empty. They show as a labelled
 * "coming soon" tile (not clickable) until you add the image and remove the flag.
 */

export interface DesignItem {
  /** Leave empty ("") for a coming-soon slot. */
  src: string;
  /** Shows a placeholder tile instead of an image. */
  comingSoon?: boolean;
  title: string;
  /** For example "Social media graphic", "Promotional flyer". */
  type: string;
  description: string;
  /** Alt text: describe what the image shows. */
  alt: string;
  width: number;
  height: number;
  tools?: string[];
}

export interface DesignGroup {
  title: string;
  /** One or two sentences shown under the group heading. */
  intro: string;
  items: DesignItem[];
}

const madeWith = ["Canva", "AI-assisted design tools"];
const modelledWith = ["Claude Code", "Three.js"];

export const designGroups: DesignGroup[] = [
  {
    title: "Sample Furniture Assembly Co.",
    intro:
      "Installation promos for the demo brand behind my furniture assembly website, made before the site was rebuilt. Warm wood, charcoal and green suit outdoor living.",
    items: [
      {
        src: "/designs/furniture-pergola-promo.jpg",
        title: "Spring pergola installation promo",
        type: "Promotional post · Sample Furniture Assembly Co. (demo brand)",
        description:
          "A seasonal offer with three reasons to book and one quote button. The dark panel keeps the text readable beside a busy outdoor photo.",
        alt: "Square promo reading Spring Pergola Installation, Book in March, free on-site measurement, licensed and insured installers, same-week scheduling, clean-up included, Get a free quote, beside a wooden pergola over a patio",
        width: 1080,
        height: 1080,
        tools: madeWith,
      },
      {
        src: "/designs/furniture-gazebo-promo.jpg",
        title: "Backyard gazebo installation promo",
        type: "Promotional post · Sample Furniture Assembly Co. (demo brand)",
        description:
          "A companion promo for gazebos in a lighter layout, showing how one brand can vary its look while keeping the same colours and message structure.",
        alt: "Square promo reading Backyard Gazebo Installation, Summer-ready in one day, free on-site quote, hardtop and soft-top gazebos, anchored for wind and rain, old packaging hauled away, Book your install, beside a wooden gazebo in a garden",
        width: 1080,
        height: 1080,
        tools: madeWith,
      },
      {
        src: "/designs/furniture-sauna-promo.jpg",
        title: "Outdoor sauna installation promo",
        type: "Promotional post · Sample Furniture Assembly Co. (demo brand)",
        description:
          "Completes the set of three. A cedar barrel sauna photo carries the wellness angle, while the layout, green button and wood trim tie it to the pergola and gazebo promos.",
        alt: "Square promo reading Outdoor Sauna Installation, Your backyard wellness retreat, free on-site quote, barrel and cabin saunas assembled, heater and wiring prep checked, level base and weatherproofing, Book your install, beside a cedar barrel sauna in a garden",
        width: 1080,
        height: 1080,
        tools: madeWith,
      },
    ],
  },
  {
    title: "Brightkey Properties",
    intro:
      "Social posts for the demo real estate agency whose website and inquiry automation are also in this portfolio. They keep to the brand's navy and blue; the website has since added gold and orange.",
    items: [
      {
        src: "/designs/brightkey-open-house.jpg",
        title: "Open house Instagram post",
        type: "Event promo · Brightkey Properties (demo brand)",
        description:
          "Promotes a weekend open house. It leads with the interior photo, then the date, time and a single call to action.",
        alt: "Instagram post reading Open House This Weekend, Rockwell Designer Loft, Makati, Saturday and Sunday 10 AM to 5 PM, with a modern condo living room and city view",
        width: 1080,
        height: 1440,
        tools: madeWith,
      },
      {
        src: "/designs/brightkey-just-listed.jpg",
        title: "Just listed post",
        type: "Listing announcement · Brightkey Properties (demo brand)",
        description:
          "Announces a new listing. The price and four key facts sit in one card under the photo, so a buyer can judge the unit at a glance before booking a viewing.",
        alt: "Instagram post reading Just listed, 2-Bedroom Condo, BGC, Taguig, 18,500,000 pesos, 2 bedrooms, 2 bathrooms, 78 sqm, 1 parking slot, Book a viewing, over a photo of a bright condo living room with a city view",
        width: 1080,
        height: 1440,
        tools: madeWith,
      },
      {
        src: "/designs/brightkey-condo-questions.jpg",
        title: "Condo buyer tips post",
        type: "Educational post · Brightkey Properties (demo brand)",
        description:
          "A helpful post rather than a sales one: five questions to ask before buying a condo. Content like this builds trust between listings. The dark layout keeps it easy on the eyes.",
        alt: "Dark navy post titled 5 questions to ask before buying a condo, listing association dues, clean title, parking slots, turnover and what the price includes, with a line drawing of a tower",
        width: 1080,
        height: 1080,
        tools: madeWith,
      },
    ],
  },
  {
    title: "Airport recruitment series",
    intro:
      "My background is in aviation, in airport customer service and operations, so I made a set of hiring posts for roles I know first-hand, as demo pieces for this portfolio. Each one looks straight down at the floor that job is done on. The scenes are 3D models built with AI-assisted coding, not photos. The company, SkyBridge Ground Services, is fictional.",
    items: [
      {
        src: "/designs/airport-passenger-service-agent.jpg",
        title: "Passenger Service Agent hiring post",
        type: "Recruitment post · SkyBridge Ground Services (demo brand)",
        description:
          "The view from above a check-in queue, with the job title set into the terminal carpet. Everyone in line needs something different: taped boxes, a surfboard, a wheelchair, a late arrival. That is the job, so the picture explains it before the text does.",
        alt: "Hiring post reading We're hiring, Passenger Service Agent, Everyone in this line has a flight to catch and one more question to ask, with duties, requirements and an email to apply, beside a check-in desk and a winding queue of travellers seen from above",
        width: 1440,
        height: 1920,
        tools: modelledWith,
      },
      {
        src: "/designs/airport-ramp-service-agent.jpg",
        title: "Ramp Service Agent hiring post",
        type: "Recruitment post · SkyBridge Ground Services (demo brand)",
        description:
          "An aircraft follows the yellow line onto its stand while a ramp agent signals stop. From above the agent is tiny, so the long shadow with crossed wands tells the story. The job title is painted on the concrete like the other apron markings.",
        alt: "Hiring post reading We're hiring, Ramp Service Agent, The captain can't see the stop line from up there, You can, with duties, requirements and an email to apply, beside an aircraft nose and a ramp agent whose shadow shows crossed marshalling wands",
        width: 1440,
        height: 1920,
        tools: modelledWith,
      },
      {
        src: "/designs/airport-gse-mechanic.jpg",
        title: "GSE Mechanic hiring post",
        type: "Recruitment post · SkyBridge Ground Services (demo brand)",
        description:
          "A baggage tug on a workshop floor with its bonnet off, a mechanic underneath and a loaded bag cart waiting behind it. GSE is ground support equipment. The three posts share one layout, typeface and hiring label, and each has its own floor colour.",
        alt: "Hiring post reading We're hiring, GSE Mechanic, There's a flight waiting on this tug, and you know what that noise is, with duties, requirements and an email to apply, beside a yellow baggage tug seen from above with a mechanic's legs sticking out from under it",
        width: 1440,
        height: 1920,
        tools: modelledWith,
      },
    ],
  },
  {
    title: "My automation services",
    intro: "Visuals for my own services, sized for LinkedIn. Each one explains one of my n8n workflows in four steps.",
    items: [
      {
        src: "/designs/services-inbox-automation.jpg",
        title: "Inbox automation marketing visual",
        type: "Marketing visual · my automation services",
        description:
          "Explains my AI Email Manager to a non-technical reader in a glance: a bold problem statement, one line on what the workflow does, and four steps from new email to your approval. The dark navy, blue and violet palette keeps it distinct from the client demo brands.",
        alt: "Square visual reading Stop sorting your inbox by hand, AI email workflows built in n8n that label, prioritise and draft replies, nothing is sent without your approval, with four steps: New email, AI classifies, Draft reply, You approve, and the footer Adimar Isip, AI Automation Specialist",
        width: 1080,
        height: 1080,
        tools: madeWith,
      },
      {
        src: "/designs/services-lead-reply.jpg",
        title: "Lead reply automation visual",
        type: "Marketing visual · my automation services",
        description:
          "Explains my lead capture workflow: a website lead is scored and saved, an AI agent drafts the reply, and nothing is sent until it's approved on Telegram. It reuses the inbox visual's layout so the series reads as one set.",
        alt: "Square visual reading Reply to every lead in minutes, An n8n workflow scores each website lead and an AI agent drafts the reply, you approve it on Telegram before it's sent, with four steps: New lead, Score and save, AI drafts reply, You approve",
        width: 1080,
        height: 1080,
        tools: madeWith,
      },
      {
        src: "/designs/services-inquiry-triage.jpg",
        title: "Inquiry triage automation visual",
        type: "Marketing visual · my automation services",
        description:
          "Explains my website inquiry workflow: each inquiry is rated hot, warm or cold by AI, logged to Google Sheets, and sent to the right advisor. It completes the three-part series, one visual per live workflow.",
        alt: "Square visual reading Know which inquiries to call first, An n8n workflow with AI triage rates every website inquiry hot, warm or cold, logs it to Google Sheets and alerts the right advisor, with four steps: Website form, AI triage, Log to Sheets, Advisor alerted",
        width: 1080,
        height: 1080,
        tools: madeWith,
      },
    ],
  },
];

/** Every design, in display order. */
export const designs: DesignItem[] = designGroups.flatMap((g) => g.items);
