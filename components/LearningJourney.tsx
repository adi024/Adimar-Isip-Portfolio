import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { learningAreas } from "@/data/learning";

export function LearningJourney() {
  return (
    <Section
      id="learning"
      title="Always Learning. Always Building."
      intro="I'm strengthening my automation skills through online courses, tutorials, and hands-on experimentation. Here is what I'm focusing on right now."
      className="border-t border-line/60 bg-ink-900/40"
    >
      <ul className="divide-y divide-line border-y border-line">
        {learningAreas.map((area) => (
          <li
            key={area.title}
            className="grid items-center gap-x-8 gap-y-1 py-5 sm:grid-cols-[minmax(0,20rem)_1fr]"
          >
            <div className="flex items-center gap-3">
              <Icon name={area.icon} className="size-5 shrink-0 text-accent" />
              <h3 className="text-base font-medium">{area.title}</h3>
            </div>
            <p className="pl-8 text-sm leading-relaxed text-muted sm:pl-0">{area.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
