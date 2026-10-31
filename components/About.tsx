import Image from "next/image";
import { Repeat, Route, Search, TrendingUp, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";

const principles: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Search,
    title: "Curious about systems",
    text: "I like to understand how tools talk to each other before I connect them.",
  },
  {
    icon: Repeat,
    title: "Focused on repetitive work",
    text: "Copying, pasting, and re-sending are the tasks I most want to hand to a workflow.",
  },
  {
    icon: Route,
    title: "Methodical by habit",
    text: "I break a process into triggers, data, and outcomes, then test each part.",
  },
  {
    icon: TrendingUp,
    title: "Committed to improving",
    text: "Every project is a chance to build something more reliable than the last.",
  },
];

export function About() {
  const { profileImage, name, professionalTitle, location, availabilityMessage } = siteConfig;

  return (
    <Section id="about" title="Building Smarter Systems, One Workflow at a Time.">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-5 text-pretty text-lg leading-relaxed text-muted lg:col-span-7">
          <p>
            I&apos;m transitioning into the automation field, and I&apos;m approaching it the way I
            approach any new system: by learning how the pieces fit together, then building to
            test my understanding.
          </p>
          <p>
            My skills so far come from structured online courses, tutorials, and hands-on
            experimentation with n8n. I know my way around its fundamentals, including its nodes
            and what each one is for, and I&apos;m now turning that knowledge into practical
            demonstration projects.
          </p>
          <p>
            I&apos;m drawn to the small, repetitive tasks that quietly use up a team&apos;s day:
            moving data between tools, sending the same notification again and again, sorting
            incoming messages. A reliable workflow can take over that routine so people can spend
            their time on work that needs judgment.
          </p>
          <blockquote className="border-l-2 border-accent pl-5 text-xl leading-relaxed text-fg">
            I&apos;m focused on understanding not just how to automate a task, but why it should be
            automated and how the workflow can make everyday business operations simpler.
          </blockquote>
        </div>

        <aside className="lg:col-span-5" aria-label="About me summary">
          <div className="rounded-2xl border border-line bg-ink-900/70 p-6">
            <div className="flex items-center gap-4">
              {profileImage ? (
                <Image
                  src={profileImage.src}
                  alt={profileImage.alt}
                  width={profileImage.width}
                  height={profileImage.height}
                  className="size-28 shrink-0 rounded-2xl border border-line-strong object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="grid size-28 shrink-0 place-items-center rounded-2xl border border-line-strong bg-ink-800 text-3xl font-semibold text-accent"
                >
                  {siteConfig.monogram.slice(0, 3)}
                </div>
              )}
              <div>
                <p className="text-lg font-semibold">{name}</p>
                <p className="text-sm text-muted">{professionalTitle}</p>
              </div>
            </div>
            <p className="mt-5 border-t border-line pt-5 text-sm leading-relaxed text-muted">
              {availabilityMessage}
            </p>
            {location ? <p className="mt-2 text-sm text-muted">{location}</p> : null}
          </div>
        </aside>
      </div>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map(({ icon: PrincipleIcon, title, text }) => (
          <li key={title} className="reveal">
            <div className="h-full rounded-2xl border border-line bg-ink-900/60 p-5">
              <PrincipleIcon className="size-5 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
