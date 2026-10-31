import { BookOpen, CircleCheck, Hammer, type LucideIcon } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import {
  levelDescriptions,
  resolveLevel,
  skillCategories,
  type SkillLevel,
} from "@/data/skills";

const levelStyle: Record<SkillLevel, { icon: LucideIcon; classes: string }> = {
  Learning: { icon: BookOpen, classes: "border-line-strong text-muted" },
  Practicing: { icon: Hammer, classes: "border-accent/40 bg-accent/10 text-accent" },
  "Applied in Demo Projects": { icon: CircleCheck, classes: "border-teal/40 bg-teal/10 text-teal" },
};

function LevelBadge({ level }: { level: SkillLevel }) {
  const { icon: LevelIcon, classes } = levelStyle[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs ${classes}`}
    >
      <LevelIcon className="size-3" aria-hidden="true" />
      {level}
    </span>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills and Tools"
      intro="The areas I'm studying and practicing, labelled by where I honestly am with each one."
      className="border-y border-line/60 bg-ink-900/40"
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <li key={category.id} className="reveal">
            <article className="h-full rounded-2xl border border-line bg-ink-900/80 p-6 transition-colors duration-200 hover:border-line-strong">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-line-strong bg-ink-800 text-accent">
                  <Icon name={category.icon} className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
              <p className="mt-3 text-sm text-muted">{category.description}</p>
              <ul className="mt-5 divide-y divide-line/70">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5 text-sm"
                  >
                    <span>{skill.name}</span>
                    <LevelBadge level={resolveLevel(skill)} />
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}

        <li className="reveal">
          <aside
            aria-label="What the skill labels mean"
            className="h-full rounded-2xl border border-dashed border-line-strong p-6"
          >
            <h3 className="text-lg font-semibold">What the labels mean</h3>
            <dl className="mt-4 space-y-4">
              {levelDescriptions.map(({ level, text }) => (
                <div key={level}>
                  <dt>
                    <LevelBadge level={level} />
                  </dt>
                  <dd className="mt-1.5 text-sm text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </li>
      </ul>
    </Section>
  );
}
