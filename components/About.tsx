import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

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
  const photo = siteConfig.profileImage;
  return (
    <section id="about" aria-labelledby="about-heading" className="border-y border-line bg-navy-900 py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 id="about-heading" className="text-balance text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">
            From operations to automation
          </h2>
          <div className="mt-6 max-w-[62ch] space-y-5 text-lg leading-relaxed text-muted">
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
              I&apos;m early in my automation career. I plan, set up and test every project here myself, and I use AI tools, including AI coding assistants, to build faster. If your team loses hours
              to copying data, chasing inquiries or sorting messages, I&apos;d like to help you get that time back.
            </p>
          </div>
          {photo ? (
            <div className="mt-8 flex items-center gap-4">
              <span className="shrink-0 rounded-full border-2 border-accent p-1">
                <Image
                  src={photo.src}
                  alt=""
                  width={64}
                  height={64}
                  className="size-16 rounded-full object-cover object-top"
                />
              </span>
              <div>
                <p className="font-semibold">{siteConfig.name}</p>
                <p className="text-sm text-muted">{siteConfig.availability}</p>
              </div>
            </div>
          ) : null}
        </div>

        <dl className="divide-y divide-line self-start border-y border-line">
          {strengths.map((s) => (
            <div key={s.term} className="py-6">
              <dt className="font-display text-xl font-semibold">{s.term}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{s.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
