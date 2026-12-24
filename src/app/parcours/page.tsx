"use client";

import Link from "next/link";
import { useState } from "react";
import { Award, Bookmark, Briefcase, CheckCircle2, ChevronRight, Circle, GraduationCap, Heart, Plus, Target, Trash2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SectionTitle, SW } from "@/components/icons";

const suggestions = [
  "Choisir mes spécialités au lycée",
  "Préparer mon dossier de bourse",
  "Trouver un stage d’observation",
  "Écrire à une marraine",
  "Visiter un établissement",
];

export default function RoadmapPage() {
  const { catalog, favorites, goals, saveGoal, toggleGoal, deleteGoal, history } = useApp();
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
        <div className="card-head">
          <span className="icon-tile icon-tile-accent"><Target size={20} strokeWidth={SW} aria-hidden="true" /></span>
          <span className="badge badge-accent">{percent} % accompli</span>
          {percent >= 100 && goals.length > 0 && (
            <span className="badge badge-primary"><Award size={14} strokeWidth={SW} aria-hidden="true" />Parcours bouclé</span>
          )}
          {percent >= 50 && percent < 100 && (
            <span className="badge"><Award size={14} strokeWidth={SW} aria-hidden="true" />Belle avancée</span>
          )}
          {history.length > 0 && (
            <span className="badge"><CheckCircle2 size={14} strokeWidth={SW} aria-hidden="true" />Test réalisé</span>
          )}
        </div>
        <div className="progress" style={{ marginTop: 12 }}><span style={{ width: `${percent}%` }} /></div>
      </section>

      <section className="card stack">
        <SectionTitle icon={Plus}>Nouvel objectif</SectionTitle>
        <div className="row goal-form">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ex. Préparer mon dossier de bourse"
            aria-label="Nouvel objectif"
            style={{ flex: 1, minWidth: 0, minHeight: 44, border: "1px solid var(--line)", borderRadius: 12, padding: "0 12px" }}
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
            <Plus size={18} strokeWidth={SW} aria-hidden="true" />
            Ajouter
          </button>
        </div>
        <div className="row">
          {suggestions.map((item) => (
            <button key={item} className="chip" type="button" onClick={() => saveGoal(item)}>
              <Plus size={14} strokeWidth={SW} aria-hidden="true" />
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="stack">
        {goals.length === 0 && <p className="card muted">Aucun objectif pour le moment. Ajoute ta première étape ci-dessus.</p>}
        {goals.map((goal) => (
          <div className="card goal-row" key={goal.id}>
            <label className="goal-check">
              <input className="sr-only" type="checkbox" checked={goal.done} onChange={() => toggleGoal(goal.id)} />
              {goal.done
                ? <CheckCircle2 size={22} strokeWidth={SW} aria-hidden="true" className="goal-done-icon" />
                : <Circle size={22} strokeWidth={SW} aria-hidden="true" className="goal-todo-icon" />}
              <span style={{ textDecoration: goal.done ? "line-through" : "none" }}>{goal.title}</span>
            </label>
            <button className="icon-btn" type="button" onClick={() => deleteGoal(goal.id)} aria-label={`Supprimer l’objectif : ${goal.title}`} title="Supprimer">
              <Trash2 size={18} strokeWidth={SW} aria-hidden="true" />
            </button>
          </div>
        ))}
      </section>

      <section className="grid grid-2">
        <div className="card">
          <SectionTitle icon={Briefcase}>Métiers enregistrés</SectionTitle>
          {savedCareers.length === 0 && <p className="muted">Aucun métier pour le moment.</p>}
          {savedCareers.map((career) => (
            <Link className="list-link saved-link" key={career.id} href={`/metiers/${career.id}`}>
              <Heart size={16} strokeWidth={SW} aria-hidden="true" className="line-icon" />
              <span>{career.title}</span>
              <ChevronRight size={16} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
            </Link>
          ))}
        </div>
        <div className="card">
          <SectionTitle icon={GraduationCap}>Formations enregistrées</SectionTitle>
          {savedFormations.length === 0 && <p className="muted">Aucune formation pour le moment.</p>}
          {savedFormations.map((formation) => (
            <Link className="list-link saved-link" key={formation.id} href={`/formations/${formation.id}`}>
              <Bookmark size={16} strokeWidth={SW} aria-hidden="true" className="line-icon" />
              <span>{formation.name}</span>
              <ChevronRight size={16} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

