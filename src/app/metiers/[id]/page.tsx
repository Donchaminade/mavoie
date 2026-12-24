"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useApp } from "@/components/AppProvider";

export default function CareerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog, favorites, toggleFavorite } = useApp();
  const career = catalog.careers.find((item) => item.id === id);
  if (!career) return <div className="page"><p>Métier introuvable.</p></div>;
  const saved = favorites.some((item) => item.kind === "career" && item.itemId === career.id);
  const formations = catalog.formations.filter((item) => item.careerIds.includes(career.id));

  return (
    <div className="page stack">
      <Link className="btn-ghost" href="/metiers">Retour au catalogue</Link>
      <p className="badge">{career.sector}</p>
      <h1>{career.title}</h1>
      <p className="lede">{career.summary}</p>
      <button className="btn-secondary" type="button" onClick={() => toggleFavorite("career", career.id)}>
        {saved ? "Retirer des favoris" : "Enregistrer ce métier"}
      </button>
      <section className="card"><h2>Le quotidien</h2><p>{career.dailyLife}</p></section>
      <section className="card"><h2>Compétences</h2><p>{career.skills.join(" · ")}</p></section>
      <section className="grid grid-2">
        <div className="card"><h2>Études</h2><p>{career.diploma}</p><p className="muted">{career.studyDuration}</p></div>
        <div className="card"><h2>Perspectives</h2><p>{career.outlook}</p></div>
        <div className="card"><h2>Rémunération</h2><p>{career.salaryFcfa}</p><p className="muted">{career.salaryIntl}</p></div>
        <div className="card"><h2>Évolution</h2><p>{career.progression}</p></div>
      </section>
      <section className="card">
        <h2>Place des femmes</h2>
        <p>{career.womenShare}</p>
      </section>
      <section className="card">
        <p className="badge">{career.portrait.label}</p>
        <h2 style={{ marginTop: 10 }}>{career.portrait.role}</h2>
        <p>« {career.portrait.quote} »</p>
        <p className="muted">{career.portrait.story}</p>
      </section>
      {formations.length > 0 && (
        <section className="stack">
          <h2>Formations liées</h2>
          {formations.map((formation) => (
            <Link className="card" key={formation.id} href={`/formations/${formation.id}`}>{formation.name}</Link>
          ))}
        </section>
      )}
    </div>
  );
}
