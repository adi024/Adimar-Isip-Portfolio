import {
  Bot,
  CalendarDays,
  Cloud,
  Code,
  Database,
  GitBranch,
  LayoutTemplate,
  Mail,
  Paintbrush,
  PenTool,
  Send,
  Server,
  Sheet,
  Sparkles,
  Users,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { toolGroups, type Tool, type ToolIcon } from "@/data/tools";
import { hasPublicFile } from "@/lib/public-file";

const icons: Record<ToolIcon, LucideIcon> = {
  workflow: Workflow,
  webhook: Webhook,
  database: Database,
  crm: Users,
  ai: Sparkles,
  agent: Bot,
  mail: Mail,
  sheet: Sheet,
  calendar: CalendarDays,
  chat: Send,
  site: LayoutTemplate,
  code: Code,
  style: Paintbrush,
  deploy: Cloud,
  server: Server,
  git: GitBranch,
  design: PenTool,
};

/** Uses public/logos/<slug>.svg or .png when it exists, otherwise the generic icon. */
function logoFor(tool: Tool): string | null {
  for (const ext of ["svg", "png"]) {
    const src = `/logos/${tool.slug}.${ext}`;
    if (hasPublicFile(src)) return src;
  }
  return null;
}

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
              {group.tools.map((tool) => {
                const logo = logoFor(tool);
                const Icon = icons[tool.icon];
                const used = tool.level === "used";
                return (
                  <li
                    key={tool.name}
                    title={tool.note}
                    className={`inline-flex items-center gap-2 rounded-lg border py-1.5 pl-2 pr-3 text-sm ${
                      used ? "border-line-strong bg-panel-800" : "border-dashed border-line-strong text-muted"
                    }`}
                  >
                    {logo ? (
                      // eslint-disable-next-line @next/next/no-img-element -- tiny static logo, no optimisation needed
                      <img src={logo} alt="" width={16} height={16} className="size-4 object-contain" />
                    ) : (
                      <Icon className={`size-4 ${used ? "text-accent" : "text-subtle"}`} aria-hidden="true" strokeWidth={2} />
                    )}
                    {tool.name}
                    <span className="sr-only">{used ? "(used in my projects)" : "(learning)"}</span>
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
