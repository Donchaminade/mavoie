"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";

export default function GuidesPage() {
  const { catalog } = useApp();
  return (
    <div className="page stack">
      <h1>Conseils pratiques</h1>
      <p className="lede">Des guides courts pour avancer : CV, lettre, entretien, parole et confiance.</p>
      <div className="grid grid-2">
        {catalog.guides.map((guide) => (
          <Link className="card" key={guide.id} href={`/conseils/${guide.id}`}>
            <h2>{guide.title}</h2>
            <p className="muted">{guide.summary}</p>
            <p className="small">{guide.minutes} min</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
