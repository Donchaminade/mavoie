"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";

export default function MentorsPage() {
  const { catalog } = useApp();
  return (
    <div className="page stack">
      <h1>Mentorat et marraines</h1>
      <p className="lede">Des marraines pour poser des questions concrètes sur un métier ou une filière. Les profils ci-dessous sont des exemples de démonstration, clairement signalés.</p>
      <p className="notice">Avant tout message, la charte de bonne conduite doit être acceptée. Si tu es mineure, n’indique jamais ton adresse, ton école ou un numéro personnel.</p>
      <div className="grid grid-2">
        {catalog.mentors.map((mentor) => (
          <Link className="card" key={mentor.id} href={`/mentorat/${mentor.id}`}>
            <div className="row">
              <h2>{mentor.displayName}</h2>
              {mentor.verified && <span className="badge badge-accent">Vérifiée</span>}
            </div>
            <p className="muted">{mentor.field} · {mentor.city}</p>
            <p>{mentor.bio}</p>
            <p className="small">{mentor.availability}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
