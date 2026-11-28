/**
 * Graphic design gallery.
 * 1. Put each image in public/designs/ (JPG, PNG or WebP, ideally 1600px on the long side).
 * 2. Add an entry below. The section appears on the site as soon as this list has items.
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

export const designs: DesignItem[] = [
  {
    src: "/designs/passenger-service-agent.jpg",
    title: "Passenger Service Agent hiring post",
    type: "Social media graphic · recruitment template",
    description:
      "A reusable square hiring post for an airport customer service role. The navy and amber layout keeps the job title, qualifications, requirements and apply button easy to scan in a feed. Text areas are placeholders, so the template can be filled in for any opening.",
    alt: "Recruitment poster reading We're hiring, Passenger Service Agent, with an agent handing a boarding pass to a traveller at an airport counter",
    width: 1080,
    height: 1080,
    tools: ["Canva", "AI-assisted design tools"],
  },
  {
    src: "/designs/ramp-service-agent.jpg",
    title: "Ramp Service Agent hiring post",
    type: "Social media graphic · recruitment template",
    description:
      "Part of the same airport recruitment series, adapted for a ground operations role. It keeps the shared layout and colours so a series of job posts looks consistent across a company's social channels.",
    alt: "Recruitment poster reading We're hiring, Ramp Service Agent, with a ground crew member in a hi-vis vest beside an aircraft",
    width: 1080,
    height: 1080,
    tools: ["Canva", "AI-assisted design tools"],
  },
  {
    src: "/designs/gse-mechanic.jpg",
    title: "GSE Mechanic hiring post",
    type: "Social media graphic · recruitment template",
    description:
      "A portrait 4:5 version of the series for a maintenance role, sized for Instagram and Facebook feeds. Qualifications and requirements sit side by side to fit the taller format.",
    alt: "Recruitment poster reading We're hiring, GSE Mechanic, with a mechanic repairing ground support equipment near an aircraft",
    width: 1080,
    height: 1350,
    tools: ["Canva", "AI-assisted design tools"],
  },
  {
    src: "/designs/brightkey-open-house.jpg",
    title: "Open house Instagram post",
    type: "Social media graphic · Brightkey Properties (demo brand)",
    description:
      "A portrait Instagram post promoting a weekend open house for the Brightkey demo agency. It reuses the website's navy and blue so the post and the site read as one brand, and leads with the interior photo, then the date, time and a single call to action.",
    alt: "Instagram post reading Open House This Weekend, Rockwell Designer Loft, Makati, Saturday and Sunday 10 AM to 5 PM, with a modern condo living room and city view",
    width: 1080,
    height: 1440,
    tools: ["Canva", "AI-assisted design tools"],
  },
  {
    src: "",
    comingSoon: true,
    title: "Spring pergola installation promo",
    type: "Promotional graphic · Sample Furniture Assembly Co.",
    description: "A square promo for the demo installation company: seasonal offer, three reasons to book and a quote button.",
    alt: "",
    width: 1080,
    height: 1080,
    tools: ["Canva"],
  },
  {
    src: "",
    comingSoon: true,
    title: "Inbox automation marketing visual",
    type: "Marketing visual · my automation services",
    description: "A LinkedIn visual for my own services, showing an email workflow from new email to approved reply.",
    alt: "",
    width: 1080,
    height: 1080,
    tools: ["Canva"],
  },
];
