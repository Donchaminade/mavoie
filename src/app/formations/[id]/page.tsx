"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Award, Bookmark, Clock, FileCheck, TrendingUp, Wallet } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { CardTitle, SW, formationIcon } from "@/components/icons";

export default function FormationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog, favorites, toggleFavorite } = useApp();
  const formation = catalog.formations.find((item) => item.id === id);
  if (!formation) return <div className="page"><p>Formation introuvable.</p></div>;
  const saved = favorites.some((item) => item.kind === "formation" && item.itemId === formation.id);
  const KindIcon = formationIcon(formation.kind);

  return (
    <div className="page stack">
      <Link className="btn-ghost back-link" href="/formations">
        <ArrowLeft size={16} strokeWidth={SW} aria-hidden="true" />
        Retour
      </Link>
      <div className="card-head">
        <span className="icon-tile icon-tile-accent"><KindIcon size={20} strokeWidth={SW} aria-hidden="true" /></span>
        <p className="badge">{formation.kind}</p>
      </div>
      <h1>{formation.name}</h1>
      <p className="lede">{formation.summary}</p>
      <button className={`btn-secondary ${saved ? "is-saved" : ""}`} type="button" onClick={() => toggleFavorite("formation", formation.id)} aria-pressed={saved}>
        <Bookmark size={18} strokeWidth={SW} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
        {saved ? "Retirer des favoris" : "Enregistrer cette formation"}
      </button>
      <section className="grid grid-2">
        <div className="card"><CardTitle icon={FileCheck}>Admission</CardTitle><p>{formation.admission}</p></div>
        <div className="card"><CardTitle icon={Clock}>Durée</CardTitle><p>{formation.duration}</p></div>
        <div className="card"><CardTitle icon={Wallet}>Coûts</CardTitle><p>{formation.cost}</p></div>
        <div className="card"><CardTitle icon={TrendingUp}>Débouchés</CardTitle><p>{formation.outcomes}</p></div>
      </section>
      <section className="card">
        <CardTitle icon={Award}>Bourses possibles</CardTitle>
        <ul>{formation.scholarships.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
    </div>
  );
}
