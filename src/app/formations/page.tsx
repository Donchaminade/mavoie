"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/AppProvider";

export default function FormationsPage() {
  const { catalog, reminders, toggleReminder } = useApp();
  const [kind, setKind] = useState("");
  const [query, setQuery] = useState("");
  const kinds = Array.from(new Set(catalog.formations.map((item) => item.kind)));
  const filtered = useMemo(
    () =>
      catalog.formations.filter((item) => {
        if (kind && item.kind !== kind) return false;
        if (query && !`${item.name} ${item.city} ${item.summary}`.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
      }),
    [catalog.formations, kind, query],
  );
  const events = [...catalog.events].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="page stack">
      <h1>Formations et bourses</h1>
      <p className="lede">Lycées techniques, universités, grandes écoles, formations professionnelles et parcours en ligne. Les dates sont indicatives : vérifie toujours l’appel officiel.</p>
      <div className="filters">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher une formation" aria-label="Rechercher une formation" />
        <select value={kind} onChange={(event) => setKind(event.target.value)} aria-label="Type de formation">
          <option value="">Tous les types</option>
          {kinds.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="grid grid-2">
        {filtered.map((formation) => (
          <Link className="card" key={formation.id} href={`/formations/${formation.id}`}>
            <span className="badge">{formation.kind}</span>
            <h2 style={{ marginTop: 10 }}>{formation.name}</h2>
            <p className="muted">{formation.city}, {formation.country}</p>
            <p>{formation.summary}</p>
          </Link>
        ))}
      </div>

      <section className="stack">
        <h2>Bourses, notamment pour les jeunes filles</h2>
        {catalog.scholarships.map((item) => (
          <article className="card" key={item.id}>
            <div className="row">
              <h3>{item.name}</h3>
              {item.dedicatedToGirls && <span className="badge badge-primary">Dédiée aux jeunes filles</span>}
            </div>
            <p>{item.audience}</p>
            <p className="muted">{item.amount}</p>
            <p className="small">{item.deadlineLabel}</p>
            <p className="small muted">{item.criteria}</p>
          </article>
        ))}
      </section>

      <section className="stack">
        <h2>Calendrier et alertes</h2>
        {events.map((event) => {
          const saved = reminders.includes(event.id);
          return (
            <article className="card" key={event.id}>
              <span className="badge">{event.kind}</span>
              <h3 style={{ marginTop: 8 }}>{event.title}</h3>
              <p className="muted">{event.date} · {event.place}</p>
              <p>{event.detail}</p>
              <button className="btn-secondary" type="button" onClick={() => toggleReminder(event.id)}>
                {saved ? "Rappel enregistré" : "Me le rappeler"}
              </button>
            </article>
          );
        })}
      </section>
    </div>
  );
}
