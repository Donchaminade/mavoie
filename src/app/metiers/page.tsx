"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/AppProvider";

export default function CareersPage() {
  const { catalog } = useApp();
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("");
  const [diploma, setDiploma] = useState("");
  const [duration, setDuration] = useState("");
  const [interest, setInterest] = useState("");

  const sectors = Array.from(new Set(catalog.careers.map((career) => career.sector))).sort();
  const interests = Array.from(new Set(catalog.careers.flatMap((career) => career.interests))).sort();

  const filtered = useMemo(() => {
    return catalog.careers.filter((career) => {
      const hay = `${career.title} ${career.summary} ${career.sector}`.toLowerCase();
      if (query && !hay.includes(query.toLowerCase())) return false;
      if (sector && career.sector !== sector) return false;
      if (diploma && career.diplomaLevel !== diploma) return false;
      if (interest && !career.interests.includes(interest) && !career.riasec.includes(interest as never)) return false;
      if (duration === "court" && career.studyMonths > 24) return false;
      if (duration === "moyen" && (career.studyMonths <= 24 || career.studyMonths > 48)) return false;
      if (duration === "long" && career.studyMonths <= 48) return false;
      return true;
    });
  }, [catalog.careers, query, sector, diploma, duration, interest]);

  return (
    <div className="page">
      <h1>Catalogue des métiers</h1>
      <p className="lede">Des fiches concrètes, avec une attention particulière aux voies où les femmes sont encore peu présentes.</p>
      <div className="filters">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un métier" aria-label="Rechercher un métier" />
        <select value={sector} onChange={(event) => setSector(event.target.value)} aria-label="Secteur">
          <option value="">Tous les secteurs</option>
          {sectors.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={duration} onChange={(event) => setDuration(event.target.value)} aria-label="Durée des études">
          <option value="">Toute durée</option>
          <option value="court">Jusqu’à 2 ans</option>
          <option value="moyen">3 à 4 ans</option>
          <option value="long">5 ans et plus</option>
        </select>
        <select value={diploma} onChange={(event) => setDiploma(event.target.value)} aria-label="Niveau de diplôme">
          <option value="">Tout diplôme</option>
          <option value="brevet">Brevet ou CAP</option>
          <option value="bac">Bac</option>
          <option value="bac+2">Bac+2</option>
          <option value="bac+3">Bac+3</option>
          <option value="bac+5">Bac+5</option>
          <option value="doctorat">Doctorat</option>
        </select>
        <select value={interest} onChange={(event) => setInterest(event.target.value)} aria-label="Centre d’intérêt">
          <option value="">Tout intérêt</option>
          {interests.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <p className="small muted">{filtered.length} métier{filtered.length > 1 ? "s" : ""}</p>
      <div className="grid grid-2">
        {filtered.map((career) => (
          <Link className="card" key={career.id} href={`/metiers/${career.id}`}>
            <span className="badge">{career.sector}</span>
            <h2 style={{ marginTop: 10 }}>{career.title}</h2>
            <p className="muted">{career.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
