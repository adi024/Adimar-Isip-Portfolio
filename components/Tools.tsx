import { Section } from "@/components/ui/Section";
import { toolGroups } from "@/data/tools";

export function Tools() {
  return (
    <Section
      id="tools"
      title="Tools and technologies"
      intro="Tools marked as used appear in at least one project on this site. The rest I am learning now."
      aside={
        <div className="flex gap-5 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" /> Used in my projects
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full border border-subtle" aria-hidden="true" /> Learning
          </span>
        </div>
      }
    >
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {toolGroups.map((group) => (
          <div key={group.title}>
            <h3 className="border-b border-line pb-3 text-lg font-semibold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <li
                  key={tool.name}
                  title={tool.note}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm ${
                    tool.level === "used" ? "border-line-strong bg-panel-800" : "border-dashed border-line-strong text-muted"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${tool.level === "used" ? "bg-accent" : "border border-subtle"}`}
                    aria-hidden="true"
                  />
                  {tool.name}
                  <span className="sr-only">{tool.level === "used" ? "(used in my projects)" : "(learning)"}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
