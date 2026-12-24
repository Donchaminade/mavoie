"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";

const suggestions = [
  "Choisir mes spécialités au lycée",
  "Préparer mon dossier de bourse",
  "Trouver un stage d’observation",
  "Écrire à une marraine",
  "Visiter un établissement",
];

export default function RoadmapPage() {
  const { catalog, favorites, goals, saveGoal, toggleGoal, history } = useApp();
  const [title, setTitle] = useState("");
  const done = goals.filter((goal) => goal.done).length;
  const percent = goals.length ? Math.round((done / goals.length) * 100) : 0;
  const savedCareers = catalog.careers.filter((career) => favorites.some((item) => item.kind === "career" && item.itemId === career.id));
  const savedFormations = catalog.formations.filter((formation) => favorites.some((item) => item.kind === "formation" && item.itemId === formation.id));

  return (
    <div className="page stack">
      <h1>Ma feuille de route</h1>
      <p className="lede">Garde tes métiers favoris, fixe des étapes et suis ta progression.</p>
      <section className="card">
        <div className="row">
          <span className="badge badge-accent">{percent} % accompli</span>
          {percent >= 100 && goals.length > 0 && <span className="badge badge-primary">Parcours bouclé</span>}
          {percent >= 50 && percent < 100 && <span className="badge">Belle avancée</span>}
          {history.length > 0 && <span className="badge">Test réalisé</span>}
        </div>
        <div className="progress" style={{ marginTop: 12 }}><span style={{ width: `${percent}%` }} /></div>
      </section>

      <section className="card stack">
        <h2>Nouvel objectif</h2>
        <div className="row">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ex. Préparer mon dossier de bourse"
            aria-label="Nouvel objectif"
            style={{ flex: 1, minHeight: 44, border: "1px solid var(--line)", borderRadius: 12, padding: "0 12px" }}
          />
          <button
            className="btn"
            type="button"
            onClick={async () => {
              if (!title.trim()) return;
              await saveGoal(title.trim());
              setTitle("");
            }}
          >
            Ajouter
          </button>
        </div>
        <div className="row">
          {suggestions.map((item) => (
            <button key={item} className="chip" type="button" onClick={() => saveGoal(item)}>{item}</button>
          ))}
        </div>
      </section>

      <section className="stack">
        {goals.map((goal) => (
          <label className="card row" key={goal.id}>
            <input type="checkbox" checked={goal.done} onChange={() => toggleGoal(goal.id)} />
            <span style={{ textDecoration: goal.done ? "line-through" : "none" }}>{goal.title}</span>
          </label>
        ))}
      </section>

      <section className="grid grid-2">
        <div className="card">
          <h2>Métiers enregistrés</h2>
          {savedCareers.length === 0 && <p className="muted">Aucun métier pour le moment.</p>}
          {savedCareers.map((career) => <p key={career.id}><Link href={`/metiers/${career.id}`}>{career.title}</Link></p>)}
        </div>
        <div className="card">
          <h2>Formations enregistrées</h2>
          {savedFormations.length === 0 && <p className="muted">Aucune formation pour le moment.</p>}
          {savedFormations.map((formation) => <p key={formation.id}><Link href={`/formations/${formation.id}`}>{formation.name}</Link></p>)}
        </div>
      </section>
    </div>
  );
}
