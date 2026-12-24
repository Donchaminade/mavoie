"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useApp } from "@/components/AppProvider";

export default function FormationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog, favorites, toggleFavorite } = useApp();
  const formation = catalog.formations.find((item) => item.id === id);
  if (!formation) return <div className="page"><p>Formation introuvable.</p></div>;
  const saved = favorites.some((item) => item.kind === "formation" && item.itemId === formation.id);

  return (
    <div className="page stack">
      <Link className="btn-ghost" href="/formations">Retour</Link>
      <p className="badge">{formation.kind}</p>
      <h1>{formation.name}</h1>
      <p className="lede">{formation.summary}</p>
      <button className="btn-secondary" type="button" onClick={() => toggleFavorite("formation", formation.id)}>
        {saved ? "Retirer des favoris" : "Enregistrer cette formation"}
      </button>
      <section className="grid grid-2">
        <div className="card"><h2>Admission</h2><p>{formation.admission}</p></div>
        <div className="card"><h2>Durée</h2><p>{formation.duration}</p></div>
        <div className="card"><h2>Coûts</h2><p>{formation.cost}</p></div>
        <div className="card"><h2>Débouchés</h2><p>{formation.outcomes}</p></div>
      </section>
      <section className="card">
        <h2>Bourses possibles</h2>
        <ul>{formation.scholarships.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
    </div>
  );
}
