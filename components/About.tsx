import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import { getCvHref, siteConfig } from "@/lib/site-config";

const strengths = [
  {
    term: "I listen before I build",
    detail:
      "Customer support taught me to understand what someone actually needs before solving it. I start every project by asking how the work is done today.",
  },
  {
    term: "I think in procedures",
    detail:
      "Operations work trained me to follow a process step by step and catch small details. I map a workflow the same way: what starts it, what must happen, and what can go wrong.",
  },
  {
    term: "I test, then label honestly",
    detail:
      "Every project on this site shows its real status: live, tested, or still an idea. You always know what exists.",
  },
];

export function About() {
  const photo = siteConfig.aboutImage;
  return (
    <section id="about" aria-labelledby="about-heading" className="tone-plum border-y border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
        {/* On phones the heading comes first and the photo rises under it, so the title sits over the head.
            On desktop it is placed beside the photo, at the top of the text column. */}
        <h2
          id="about-heading"
          data-reveal="rise"
          className="relative z-10 text-balance text-[length:var(--text-section)] leading-[1.06] lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pt-10"
        >
          From operations to automation
        </h2>
        {photo ? (
          <figure className="-mt-12 sm:-mt-16 lg:col-span-8 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-start">
            <div className="about-photo" data-reveal="photo">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 780px, 100vw"
                className="aspect-[5/4] w-full object-cover object-[45%_22%] lg:aspect-square lg:object-[45%_30%]"
              />
            </div>
            <figcaption className="relative hidden lg:-mt-20 lg:block">
              <span className="block font-medium">{siteConfig.name}</span>
              <span className="block text-sm text-muted">{siteConfig.availability}</span>
            </figcaption>
          </figure>
        ) : null}

        <div className="relative -mt-20 sm:-mt-28 lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:mt-0">
          {photo ? (
            <p className="mt-4 lg:hidden">
              <span className="block font-medium">{siteConfig.name}</span>
              <span className="block text-sm text-muted">{siteConfig.availability}</span>
            </p>
          ) : null}
          <div data-reveal="lines" className="mt-6 max-w-[62ch] space-y-5 text-lg leading-relaxed text-muted">
            <p>
              My background is in customer support and aviation-related operations. That work built the habits I bring
              to automation: clear communication, careful problem-solving, attention to detail, and thinking about work
              as a process from start to finish.
            </p>
            <p>
              Now I build those processes as workflows. I learn fast through courses, documentation and hands-on
              projects, and I keep a person in control wherever it matters: the AI writes drafts but a person approves them,
              checks stop bad data, and I get an alert when something fails.
            </p>
            <p>
              I build the websites and the backend automation behind them, and I also design social media graphics and
              direct short motion graphics with AI-assisted production.
            </p>
            <p>
              I&apos;m early in my automation career. I plan, set up and test every project here myself, and I use AI tools, including AI coding assistants, to build faster. If your team loses hours
              to copying data, chasing inquiries or sorting messages, I&apos;d like to help you get that time back.
            </p>
            {getCvHref() ? (
              <p>
                <LinkButton href={getCvHref()} variant="secondary" external>
                  View my CV (PDF)
                </LinkButton>
              </p>
            ) : null}
          </div>

          <dl data-reveal="lines" className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-3 sm:gap-6">
            {strengths.map((s) => (
              <div key={s.term}>
                <dt className="font-display text-lg font-medium leading-snug">{s.term}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{s.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
