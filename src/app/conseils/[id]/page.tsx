"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SW } from "@/components/icons";

export default function GuideDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog } = useApp();
  const guide = catalog.guides.find((item) => item.id === id);
  if (!guide) return <div className="page"><p>Guide introuvable.</p></div>;
  return (
    <div className="page stack">
      <Link className="btn-ghost back-link" href="/conseils">
        <ArrowLeft size={16} strokeWidth={SW} aria-hidden="true" />
        Retour aux conseils
      </Link>
      <h1>{guide.title}</h1>
      <p className="lede">{guide.summary}</p>
      <p className="badge meta-item" style={{ justifySelf: "start" }}>
        <Clock size={13} strokeWidth={SW} aria-hidden="true" />
        {guide.minutes} min de lecture
      </p>
      {guide.sections.map((section) => (
        <section className="card" key={section.heading}>
          <h2 className="card-title"><BookOpen size={18} strokeWidth={SW} aria-hidden="true" /><span>{section.heading}</span></h2>
          <p>{section.body}</p>
        </section>
      ))}
    </div>
  );
}
