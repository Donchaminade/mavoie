"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useApp } from "@/components/AppProvider";

export default function GuideDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog } = useApp();
  const guide = catalog.guides.find((item) => item.id === id);
  if (!guide) return <div className="page"><p>Guide introuvable.</p></div>;
  return (
    <div className="page stack">
      <Link className="btn-ghost" href="/conseils">Retour aux conseils</Link>
      <h1>{guide.title}</h1>
      <p className="lede">{guide.summary}</p>
      {guide.sections.map((section) => (
        <section className="card" key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </div>
  );
}
