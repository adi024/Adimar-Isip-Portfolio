import { existsSync } from "node:fs";
import path from "node:path";

/** True when a file exists in /public. Used so a missing screenshot never shows as a broken image. */
export function hasPublicFile(src: string | undefined): boolean {
  if (!src) return false;
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}
