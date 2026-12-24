"use client";

import Link from "next/link";
import { BookOpen, ChevronRight, Clock, FileText, MessageCircle, Mic, Sparkles, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SW } from "@/components/icons";

const guideIcons: Record<string, LucideIcon> = {
  cv: FileText,
  lettre: FileText,
  entretien: MessageCircle,
  parole: Mic,
  confiance: Sparkles,
};

export default function GuidesPage() {
  const { catalog } = useApp();
  return (
    <div className="page stack">
      <h1>Conseils pratiques</h1>
      <p className="lede">Des guides courts pour avancer : CV, lettre, entretien, parole et confiance.</p>
      <div className="grid grid-2">
        {catalog.guides.map((guide) => {
          const Icon = guideIcons[guide.id] ?? BookOpen;
          return (
            <Link className="card card-link" key={guide.id} href={`/conseils/${guide.id}`}>
              <div className="card-head">
                <span className="icon-tile"><Icon size={20} strokeWidth={SW} aria-hidden="true" /></span>
                <span className="badge meta-item"><Clock size={13} strokeWidth={SW} aria-hidden="true" />{guide.minutes} min</span>
                <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
              </div>
              <h2 style={{ marginTop: 10 }}>{guide.title}</h2>
              <p className="muted">{guide.summary}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
