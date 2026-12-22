import { Section } from "@/components/ui/Section";
import { ToolIcon } from "@/components/ToolIcon";
import { ToolNote } from "@/components/ToolNote";
import { toolGroups } from "@/data/tools";

export function Tools() {
  return (
    <Section
      id="tools"
      title="Tools and technologies"
      intro="Highlighted tools are ones I already use, most of them in the projects on this site. The rest I am learning now. Hover or tap an underlined tool for a short note."
      aside={
        <div className="flex gap-5 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-5 rounded border border-accent/75 bg-accent/15" aria-hidden="true" /> Tools I use
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-5 rounded border border-dashed border-line-strong" aria-hidden="true" /> Learning
          </span>
        </div>
      }
    >
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {toolGroups.map((group) => (
          <div key={group.title}>
            <h3 className="border-b border-line pb-3 text-lg font-medium">{group.title}</h3>
            <ul data-reveal="switch" className="mt-4 flex flex-wrap gap-2">
              {group.tools.map((tool, i) => {
                const used = tool.level === "used";
                return (
                  <li
                    key={tool.name}
                    style={{ ["--i" as string]: i }}
                    tabIndex={tool.note ? 0 : undefined}
                    className={`tool-pill relative inline-flex items-center gap-2 rounded-lg border py-1.5 pl-2 pr-3 text-sm ${
                      used ? "border-accent/75 bg-accent/15 text-fg" : "border-dashed border-line-strong text-muted"
                    } ${tool.note ? "cursor-help focus-visible:outline-2 focus-visible:outline-accent" : ""}`}
                  >
                    <ToolIcon icon={tool.icon} slug={tool.slug} muted={!used} accent={used} />
                    <span className={tool.note ? "underline decoration-dotted decoration-subtle underline-offset-4" : undefined}>
                      {tool.name}
                    </span>
                    <span className="sr-only">{used ? "(I use this)" : "(learning)"}</span>
                    {tool.note ? <ToolNote text={tool.note} /> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
