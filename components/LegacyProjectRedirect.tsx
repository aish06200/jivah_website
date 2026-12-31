"use client";

import { useEffect } from "react";
import { withBase } from "@/lib/base";

/** Old project addresses (placeholder slugs like /projects/jivah-grove-nashik/) send visitors to the renamed page. */
export function LegacyProjectRedirect({ to, name }: { to: string; name: string }) {
  useEffect(() => {
    window.location.replace(withBase(`/projects/${to}/`));
  }, [to]);
  return <p className="site-pad py-20 text-muted">Redirecting to {name}…</p>;
}
