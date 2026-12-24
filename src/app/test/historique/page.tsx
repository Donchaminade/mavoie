"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";

export default function HistoryPage() {
  const { history } = useApp();
  return (
    <div className="page stack">
      <h1>Historique de mes résultats</h1>
      <p className="lede">Chaque passage est conservé pour voir comment tes préférences évoluent.</p>
      {history.length === 0 && <p className="card">Aucun résultat pour le moment.</p>}
      {history.map((item) => (
        <article className="card" key={item.id}>
          <p className="small muted">{new Date(item.createdAt).toLocaleString("fr-FR")}</p>
          <h2>{item.talents[0]?.label}</h2>
          <p>Profil {item.profile}. Métier #1 : {item.careers[0]?.title} ({item.careers[0]?.match} %).</p>
          <p className="small muted">
            Dons cachés : {item.talents.slice(1, 4).map((talent) => `${talent.label} ${talent.score} %`).join(" · ")}
          </p>
        </article>
      ))}
      <Link className="btn" href="/test">Refaire le test</Link>
    </div>
  );
}
