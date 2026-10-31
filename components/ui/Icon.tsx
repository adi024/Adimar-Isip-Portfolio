import type { LucideProps } from "lucide-react";
import { icons, type IconKey } from "@/lib/icons";

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
