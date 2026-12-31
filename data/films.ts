/**
 * Motion graphics, shown in groups. The first group comes right after the title.
 * Each film needs these files in /public/films, all starting with the film's name:
 *   name.mp4 (web copy, 8 MB or less), name.en.vtt (captions),
 *   name.jpg (the closing title, used as the still picture),
 *   name.preview.mp4 (silent, about 8 seconds, a few quick shots that end on that same closing title),
 *   scenes/name-1.jpg to name-4.jpg (one picture for each scene below).
 */

export interface Film {
  /** File name in /public/films, without the ending. */
  file: string;
  title: string;
  /** Length in seconds. */
  seconds: number;
  description: string;
  /** What the still picture shows. */
  alt: string;
  /** Where each of the four scene buttons starts the film, in seconds. */
  scenes: readonly [number, number, number, number];
}

export interface FilmGroup {
  /** The part of the page address after #, for links to this group. */
  id: string;
  /** The heading, in three sizes: "Real estate:", "Brightkey Properties", "(demo brand)". The first and the last can be left out. */
  kind?: string;
  name: string;
  note?: string;
  line: string;
  figure: "circuit" | "door" | "pergola";
  /** The colours and the edge at the top, taken from the films. */
  world: "automation" | "brightkey" | "furniture";
  films: Film[];
}

export const filmsIntro =
  "Short films that explain a business in under a minute. I direct the idea, the story and the pacing, and deliver in days rather than weeks.";
export const filmsClosing = { title: "Have something to explain? Let's make it a film.", button: "Tell me about it" };

export const filmGroups: FilmGroup[] = [
  {
    id: "automation-films",
    name: "AI Automation Services",
    line: "An ad for my own work, told through a small shop at the end of a long day.",
    figure: "circuit",
    world: "automation",
    films: [
      {
        file: "automation-on",
        title: "Automation On",
        seconds: 40,
        description:
          "It's 6 p.m. and the orders are still piling up. Then one switch turns on, and the camera goes inside the monitor, where every order is read, logged and answered by itself. The shop, the hours and the savings are a worked example.",
        alt: "Closing title: Let automation handle the busywork, while you grow. Below it, the steps of an order light up on a circuit board",
        scenes: [0, 10, 23, 26],
      },
    ],
  },
  {
    id: "brightkey-films",
    kind: "Real estate:",
    name: "Brightkey Properties",
    note: "(demo brand)",
    line: "Both films were finished in two days, including revisions.",
    figure: "door",
    world: "brightkey",
    films: [
      {
        file: "square-meters",
        title: "Square Meters",
        seconds: 45,
        description:
          "How big is 38 square meters? This film opens the doors of four properties, from a small condo to a warehouse, so viewers can see the difference in size.",
        alt: "Closing title: Brightkey Properties, beside a golden key cut like a city skyline",
        scenes: [1, 9, 15, 23],
      },
      {
        file: "in-this-shot",
        title: "In This Shot",
        seconds: 30,
        description:
          "Real drone footage and property photos, brought to life with camera movement. The words appear inside each scene, as if they were really there.",
        alt: "Closing title: Brightkey Properties, above office towers at sunset",
        scenes: [0, 5, 10, 14],
      },
    ],
  },
  {
    id: "furniture-films",
    kind: "Home services:",
    name: "Sample Furniture Assembly Co.",
    note: "(demo brand)",
    line: "Two ads for a crew that builds the saunas, pergolas and sheds people buy online.",
    figure: "pergola",
    world: "furniture",
    films: [
      {
        file: "one-bolt-left-over",
        title: "One Bolt Left Over",
        seconds: 35,
        description:
          "You finish building, and one bolt is still on the floor. This ad starts with that sinking feeling, then shows how a crew gets the whole job right.",
        alt: "Closing title: Sample Furniture Assembly Co. You bought it. We'll build it.",
        scenes: [0, 5, 22, 28],
      },
      {
        file: "158-parts",
        title: "158 Parts",
        seconds: 35,
        description:
          "A box bursts open and a barrel sauna builds itself, one part at a time. At the end, the drawing turns into a photo of the finished sauna.",
        alt: "Closing title: Sample Furniture Assembly Co., beside a finished barrel sauna",
        scenes: [0, 6, 10, 22],
      },
    ],
  },
];
