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
const picturedWith = ["Claude Code", "Figma AI images"];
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
      "Social posts for the demo real estate agency whose website and inquiry automation are also in this portfolio. The open house post and the buyer guide are each built around a single picture: an open door and five keys.",
    items: [
      {
        src: "/designs/brightkey-open-house.jpg",
        title: "Open house Instagram post",
        type: "Event promo · Brightkey Properties (demo brand)",
        description:
          "The post is a navy wall with its door standing open. The headline sits on the wall, and the doorway shows the sunny loft you are invited to see. The picture is AI-generated.",
        alt: "Post reading Open House This Weekend, Rockwell Designer Loft, Makati, Saturday and Sunday, 10 AM to 5 PM, Book your viewing, on a navy wall beside an open door to a sunny loft with a city view",
        width: 1440,
        height: 1920,
        tools: picturedWith,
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
          "A helpful post rather than a sales one. Five keys hang on a stone wall, one for each question a buyer should ask before paying for a condo. The picture is AI-generated.",
        alt: "Buyer guide reading 5 questions to ask before buying a condo: association dues, clean title, parking slots, turnover and what the price includes, each beside a different key hanging on a pale stone wall",
        width: 1440,
        height: 1920,
        tools: picturedWith,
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
    intro: "Posts for my own services. Each one explains one of my n8n workflows through the tools it runs on: the nodes, the inbox and the spreadsheet.",
    items: [
      {
        src: "/designs/services-inbox-automation.jpg",
        title: "Inbox automation marketing visual",
        type: "Marketing visual · my automation services",
        description:
          "Explains my AI Email Manager. The workflow's nodes run across the wall, and the screen shows the result: an inbox where every email has its label and one draft waits for your approval. The emails are samples. The desk picture is AI-generated.",
        alt: "Post reading Stop sorting your inbox by hand. Five connected nodes: New email, AI classifies, Label in Gmail, Draft a reply, You approve. Below, a monitor shows a sample inbox with a label on each email and one marked Draft ready, waiting for your approval",
        width: 1440,
        height: 1920,
        tools: picturedWith,
      },
      {
        src: "/designs/services-lead-reply.jpg",
        title: "Lead reply automation visual",
        type: "Marketing visual · my automation services",
        description:
          "Explains my lead capture workflow as it looks on the n8n canvas, shortened to eight nodes. The green steps are done, and the run is paused at the Telegram review until you approve the reply. The desk picture is AI-generated.",
        alt: "Post reading Reply to every lead in minutes, above a monitor showing an n8n workflow: New Lead Webhook, Score Lead, Save Lead to CRM Table, AI Lead Reply Agent with Gemini, Log Lead in Sheet, Review on Telegram marked Waiting for you, Send, Rewrite or Reject, and Send Reply to Lead",
        width: 1440,
        height: 1920,
        tools: picturedWith,
      },
      {
        src: "/designs/services-inquiry-triage.jpg",
        title: "Inquiry triage automation visual",
        type: "Marketing visual · my automation services",
        description:
          "Explains my website inquiry workflow. The nodes lead to the Google Sheet they fill in, where each inquiry is rated hot, warm or cold with a score. The leads are samples. The desk picture is AI-generated.",
        alt: "Post reading Know which inquiries to call first. Four connected nodes: Website form, AI triage, Log to Sheets, Email the advisor. Below, a monitor shows a sample spreadsheet of inquiries with an urgency of Hot, Warm or Cold and a score",
        width: 1440,
        height: 1920,
        tools: picturedWith,
      },
    ],
  },
];

/** Every design, in display order. */
export const designs: DesignItem[] = designGroups.flatMap((g) => g.items);
