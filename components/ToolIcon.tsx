import {
  Bot,
  CalendarDays,
  Clock,
  Cloud,
  Code,
  Database,
  GitBranch,
  ImagePlus,
  LayoutTemplate,
  Mail,
  MessagesSquare,
  NotebookPen,
  Paintbrush,
  PenTool,
  Plug,
  Send,
  Server,
  Shapes,
  Sheet,
  ShoppingBag,
  Users,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ToolIcon as ToolIconName } from "@/data/tools";
import { hasPublicFile } from "@/lib/public-file";

const icons: Record<ToolIconName, LucideIcon> = {
  workflow: Workflow,
  webhook: Webhook,
  database: Database,
  crm: Users,
  ai: Bot,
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
  image: ImagePlus,
  store: ShoppingBag,
  clock: Clock,
  icons: Shapes,
  api: Plug,
  notes: NotebookPen,
  message: MessagesSquare,
};

/** Uses public/logos/<slug>.svg or .png when it exists, otherwise the generic Lucide icon. */
export function ToolIcon({ icon, slug, muted = false, accent = false }: { icon: ToolIconName; slug?: string; muted?: boolean; accent?: boolean }) {
  if (slug) {
    for (const ext of ["svg", "png"]) {
      const src = `/logos/${slug}.${ext}`;
      if (hasPublicFile(src)) {
        // eslint-disable-next-line @next/next/no-img-element -- tiny static logo, no optimisation needed
        return <img src={src} alt="" width={16} height={16} className="size-4 object-contain" />;
      }
    }
  }
  const Icon = icons[icon];
  return <Icon className={`size-4 ${muted ? "text-subtle" : accent ? "text-accent" : "text-muted"}`} aria-hidden="true" strokeWidth={1.75} />;
}
