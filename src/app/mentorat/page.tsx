"use client";

import Link from "next/link";
import { BadgeCheck, ChevronRight, Clock, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SW } from "@/components/icons";

export default function MentorsPage() {
  const { catalog } = useApp();
  return (
    <div className="page stack">
      <h1>Mentorat et marraines</h1>
      <p className="lede">Des marraines pour poser des questions concrètes sur un métier ou une filière. Les profils ci-dessous sont des exemples de démonstration, clairement signalés.</p>
      <p className="notice notice-icon">
        <ShieldCheck size={18} strokeWidth={SW} aria-hidden="true" />
        <span>Avant tout message, la charte de bonne conduite doit être acceptée. Si tu es mineure, n’indique jamais ton adresse, ton école ou un numéro personnel.</span>
      </p>
      <div className="grid grid-2">
        {catalog.mentors.map((mentor) => (
          <Link className="card card-link" key={mentor.id} href={`/mentorat/${mentor.id}`}>
            <div className="row">
              <span className="avatar" aria-hidden="true">{mentor.displayName.trim().charAt(0)}</span>
              <h2 style={{ margin: 0 }}>{mentor.displayName}</h2>
              {mentor.verified && (
                <span className="badge badge-accent"><BadgeCheck size={14} strokeWidth={SW} aria-hidden="true" />Vérifiée</span>
              )}
              <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
            </div>
            <p className="muted">{mentor.field} · {mentor.city}</p>
            <p>{mentor.bio}</p>
            <p className="small meta-item"><Clock size={14} strokeWidth={SW} aria-hidden="true" />{mentor.availability}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
