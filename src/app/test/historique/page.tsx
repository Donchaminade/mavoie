"use client";

import Link from "next/link";
import { Award, Briefcase, Calendar, History, Lightbulb, RotateCcw } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SW } from "@/components/icons";
import { goals } from "@/data/quiz";

export default function HistoryPage() {
  const { history } = useApp();
  return (
    <div className="page stack">
      <h1 className="title-with-icon"><History size={26} strokeWidth={SW} aria-hidden="true" />Historique de mes résultats</h1>
      <p className="lede">Chaque passage est conservé pour voir comment tes préférences évoluent.</p>
      {history.length === 0 && <p className="card">Aucun résultat pour le moment.</p>}
      {history.map((item) => (
        <article className="card" key={item.id}>
          <p className="small muted meta-line">
            <span className="meta-item"><Calendar size={14} strokeWidth={SW} aria-hidden="true" />{new Date(item.createdAt).toLocaleString("fr-FR")}</span>
            <span className="badge">{goals.find((goal) => goal.id === item.goal)?.title}</span>
          </p>
          <h2 className="card-title" style={{ marginTop: 8 }}><Award size={18} strokeWidth={SW} aria-hidden="true" /><span>{item.talents[0]?.label}</span></h2>
          <p className="meta-item"><Briefcase size={14} strokeWidth={SW} aria-hidden="true" />Profil {item.profile}. Métier #1 : {item.careers[0]?.title} ({item.careers[0]?.match} %).</p>
          <p className="small muted meta-item" style={{ alignItems: "flex-start" }}>
            <Lightbulb size={14} strokeWidth={SW} aria-hidden="true" style={{ marginTop: 3 }} />
            <span>Dons cachés : {item.talents.slice(1, 4).map((talent) => `${talent.label} ${talent.score} %`).join(" · ")}</span>
          </p>
        </article>
      ))}
      <Link className="btn" href="/test">
        <RotateCcw size={18} strokeWidth={SW} aria-hidden="true" />
        Refaire le test
      </Link>
    </div>
  );
}
