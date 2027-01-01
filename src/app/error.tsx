"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("LINKUP page error:", error);
  }, [error]);

  return (
    <main className="state-screen">
      <span className="eyebrow"><i />A TEMPORARY INTERRUPTION</span>
      <h1>Something interrupted the connection.</h1>
      <p>Please try once more. If it keeps happening, come back a little later.</p>
      <button className="button button-dark" type="button" onClick={() => reset()}><RefreshCw size={15} /> Try again</button>
    </main>
  );
}
