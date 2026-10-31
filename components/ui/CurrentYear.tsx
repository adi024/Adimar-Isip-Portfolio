"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Shows the visitor's current year. Falls back to the build year on the server, with no hydration mismatch. */
export function CurrentYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );
  return <>{year}</>;
}
