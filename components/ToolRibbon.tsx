import { ToolIcon } from "@/components/ToolIcon";
import { toolGroups } from "@/data/tools";

/** Only tools used in published projects; tools still being learned stay in the About section. */
const ribbonTools = toolGroups.flatMap((group) => group.tools).filter((tool) => tool.level === "used");

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {ribbonTools.map((tool) => (
        <li
          key={tool.slug}
          className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-panel-800 px-4 py-2 text-sm font-medium text-fg"
        >
          <ToolIcon icon={tool.icon} slug={tool.slug} />
          {tool.name}
        </li>
      ))}
    </ul>
  );
}

/** A slowly moving strip of the tools I use. Pauses on hover; stands still for reduced motion. */
export function ToolRibbon() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8">
      <p className="mb-3 text-sm text-muted">Tools I build with</p>
      <div className="ribbon-mask overflow-hidden">
        <div className="ribbon-track flex w-max">
          <Track />
          <Track hidden />
        </div>
      </div>
    </div>
  );
}
