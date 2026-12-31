"use client";

import { useEffect } from "react";

export default function LegacyCourtyardRedirect() {
  useEffect(() => {
    window.location.replace("/projects/manor-garden/");
  }, []);

  return (
    <p className="site-pad py-20 text-muted">
      Redirecting to Manor Garden…
    </p>
  );
}
