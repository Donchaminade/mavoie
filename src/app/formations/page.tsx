"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Award, Bell, BellRing, Calendar, ChevronRight, MapPin, Search } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SectionTitle, SW, formationIcon } from "@/components/icons";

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
        <label className="search-field">
          <Search size={18} strokeWidth={SW} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher une formation" aria-label="Rechercher une formation" />
        </label>
        <select value={kind} onChange={(event) => setKind(event.target.value)} aria-label="Type de formation">
          <option value="">Tous les types</option>
          {kinds.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="grid grid-2">
        {filtered.map((formation) => {
          const Icon = formationIcon(formation.kind);
          return (
            <Link className="card card-link" key={formation.id} href={`/formations/${formation.id}`}>
              <div className="card-head">
                <span className="icon-tile icon-tile-accent"><Icon size={20} strokeWidth={SW} aria-hidden="true" /></span>
                <span className="badge">{formation.kind}</span>
                <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
              </div>
              <h2 style={{ marginTop: 10 }}>{formation.name}</h2>
              <p className="muted meta-item"><MapPin size={14} strokeWidth={SW} aria-hidden="true" />{formation.city}, {formation.country}</p>
              <p>{formation.summary}</p>
            </Link>
          );
        })}
      </div>

      <section className="stack">
        <SectionTitle icon={Award}>Bourses, notamment pour les jeunes filles</SectionTitle>
        {catalog.scholarships.map((item) => (
          <article className="card" key={item.id}>
            <div className="card-head">
              <span className="icon-tile"><Award size={20} strokeWidth={SW} aria-hidden="true" /></span>
              {item.dedicatedToGirls && <span className="badge badge-primary">Dédiée aux jeunes filles</span>}
            </div>
            <h3 style={{ marginTop: 10 }}>{item.name}</h3>
            <p>{item.audience}</p>
            <p className="muted">{item.amount}</p>
            <p className="small meta-item"><Calendar size={14} strokeWidth={SW} aria-hidden="true" />{item.deadlineLabel}</p>
            <p className="small muted">{item.criteria}</p>
          </article>
        ))}
      </section>

      <section className="stack">
        <SectionTitle icon={Calendar}>Calendrier et alertes</SectionTitle>
        {events.map((event) => {
          const saved = reminders.includes(event.id);
          return (
            <article className="card" key={event.id}>
              <span className="badge">{event.kind}</span>
              <h3 style={{ marginTop: 8 }}>{event.title}</h3>
              <p className="muted meta-line">
                <span className="meta-item"><Calendar size={14} strokeWidth={SW} aria-hidden="true" />{event.date}</span>
                <span className="meta-item"><MapPin size={14} strokeWidth={SW} aria-hidden="true" />{event.place}</span>
              </p>
              <p>{event.detail}</p>
              <button className={`btn-secondary ${saved ? "is-saved-accent" : ""}`} type="button" onClick={() => toggleReminder(event.id)} aria-pressed={saved}>
                {saved ? <BellRing size={18} strokeWidth={SW} aria-hidden="true" /> : <Bell size={18} strokeWidth={SW} aria-hidden="true" />}
                {saved ? "Rappel enregistré" : "Me le rappeler"}
              </button>
            </article>
          );
        })}
      </section>
    </div>
  );
}
