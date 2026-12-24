"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";

export default function HomePage() {
  const { catalog, history, goals, online } = useApp();
  const latest = history[0];
  const featured = catalog.careers.filter((career) =>
    ["ingenieure-logiciel", "ingenieure-solaire", "cybersecurite", "soudeuse", "entrepreneure", "data-ia"].includes(career.id),
  );
  const upcoming = [...catalog.events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  const done = goals.filter((goal) => goal.done).length;

  return (
    <div className="page">
      <section className="hero stack">
        <p className="badge badge-primary">Pour les jeunes filles, du collège aux premiers emplois</p>
        <h1>Découvre tes talents, y compris tes dons cachés.</h1>
        <p className="lede">
          MaVoie t’aide à mieux te connaître, à relier ce que tu aimes à des métiers concrets, puis à avancer avec des marraines, des formations et une feuille de route.
        </p>
        <div className="row">
          <Link className="btn" href="/test">Commencer le test</Link>
          <Link className="btn-secondary" href="/metiers">Explorer les métiers</Link>
        </div>
        <p className="small muted">{online ? "En ligne" : "Hors ligne — les contenus déjà enregistrés restent disponibles."}</p>
      </section>

      {latest && (
        <section className="card" style={{ marginTop: 24 }}>
          <p className="badge badge-accent">Dernier résultat</p>
          <h2 style={{ marginTop: 8 }}>Talent principal : {latest.talents[0]?.label}</h2>
          <p className="muted">Profil {latest.profile}. Métier le mieux classé : {latest.careers[0]?.title} ({latest.careers[0]?.match} %).</p>
          <Link className="btn-ghost" href="/test">Revoir ou refaire le test</Link>
        </section>
      )}

      <section style={{ marginTop: 32 }}>
        <h2>Métiers où les femmes sont encore trop peu nombreuses</h2>
        <div className="grid grid-3" style={{ marginTop: 14 }}>
          {featured.map((career) => (
            <Link className="card" key={career.id} href={`/metiers/${career.id}`}>
              <span className="badge">{career.sector}</span>
              <h3 style={{ marginTop: 10 }}>{career.title}</h3>
              <p className="muted small">{career.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-2" style={{ marginTop: 32 }}>
        <div className="card">
          <h2>Prochaines dates</h2>
          <div className="stack">
            {upcoming.map((event) => (
              <div key={event.id}>
                <strong>{event.title}</strong>
                <p className="small muted">{event.date} · {event.place}</p>
              </div>
            ))}
          </div>
          <Link className="btn-ghost" href="/formations">Voir le calendrier</Link>
        </div>
        <div className="card">
          <h2>Ta feuille de route</h2>
          <p className="muted">
            {goals.length === 0
              ? "Ajoute un premier objectif, par exemple choisir tes spécialités ou préparer un dossier de bourse."
              : `${done} objectif${done > 1 ? "s" : ""} terminé${done > 1 ? "s" : ""} sur ${goals.length}.`}
          </p>
          <Link className="btn-secondary" href="/parcours">Ouvrir mon parcours</Link>
        </div>
      </section>
    </div>
  );
}
