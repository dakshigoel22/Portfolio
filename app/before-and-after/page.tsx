import type { Metadata } from "next";
import { Recording } from "@/components/Recording";
import { CHANGES } from "@/content/evolution";

export const metadata: Metadata = { title: "Before and after" };

export default function BeforeAndAfter() {
  return (
    <main className="page">
      <h1>Before and after</h1>
      <p>How this site changed. The previous one is still open to visit.</p>
      <Recording />
      {/* A plain link: the old site is a separate static app. */}
      <p><a className="btn" href="/v1">Open the old site</a></p>
      <div className="compare">
        {CHANGES.map((c) => (
          <div className="card reveal" key={c.aspect}>
            <h3>{c.aspect}</h3>
            <p><span className="mute">Before: </span>{c.before}</p>
            <p><span className="mute">After: </span>{c.after}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
