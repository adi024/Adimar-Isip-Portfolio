import { Section } from "@/components/ui/Section";
import { ToolIcon } from "@/components/ToolIcon";
import { toolGroups } from "@/data/tools";

export function Tools() {
  return (
    <Section
      id="tools"
      title="Tools and technologies"
      intro="Tools marked as used appear in at least one project on this site. The rest I am learning now. Hover or tap an underlined tool for a short note."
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
              {group.tools.map((tool) => {
                const used = tool.level === "used";
                return (
                  <li
                    key={tool.name}
                    tabIndex={tool.note ? 0 : undefined}
                    className={`tool-pill relative inline-flex items-center gap-2 rounded-lg border py-1.5 pl-2 pr-3 text-sm ${
                      used ? "border-line-strong bg-panel-800" : "border-dashed border-line-strong text-muted"
                    } ${tool.note ? "cursor-help focus-visible:outline-2 focus-visible:outline-accent" : ""}`}
                  >
                    <ToolIcon icon={tool.icon} slug={tool.slug} muted={!used} />
                    <span className={tool.note ? "underline decoration-dotted decoration-subtle underline-offset-4" : undefined}>
                      {tool.name}
                    </span>
                    <span className="sr-only">{used ? "(used in my projects)" : "(learning)"}</span>
                    {tool.note ? (
                      <span
                        role="tooltip"
                        className="tool-note pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-max max-w-[12rem] sm:max-w-[15rem] rounded-lg border border-line-strong bg-panel-800 px-3 py-2 text-xs leading-snug text-fg shadow-lg"
                      >
                        {tool.note}
                      </span>
                    ) : null}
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
