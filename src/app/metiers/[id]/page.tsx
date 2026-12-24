"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Briefcase as BriefcaseIcon,
  ChevronRight,
  Clock,
  GraduationCap,
  Heart,
  Quote,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { CardTitle, SectionTitle, SW, sectorIcon } from "@/components/icons";

export default function CareerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog, favorites, toggleFavorite } = useApp();
  const career = catalog.careers.find((item) => item.id === id);
  if (!career) return <div className="page"><p>Métier introuvable.</p></div>;
  const saved = favorites.some((item) => item.kind === "career" && item.itemId === career.id);
  const formations = catalog.formations.filter((item) => item.careerIds.includes(career.id));
  const SectorIcon = sectorIcon(career.sector);

  return (
    <div className="page stack">
      <Link className="btn-ghost back-link" href="/metiers">
        <ArrowLeft size={16} strokeWidth={SW} aria-hidden="true" />
        Retour au catalogue
      </Link>
      <div className="card-head">
        <span className="icon-tile"><SectorIcon size={20} strokeWidth={SW} aria-hidden="true" /></span>
        <p className="badge">{career.sector}</p>
      </div>
      <h1>{career.title}</h1>
      <p className="lede">{career.summary}</p>
      <button className={`btn-secondary ${saved ? "is-saved" : ""}`} type="button" onClick={() => toggleFavorite("career", career.id)} aria-pressed={saved}>
        <Heart size={18} strokeWidth={SW} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
        {saved ? "Retirer des favoris" : "Enregistrer ce métier"}
      </button>
      <section className="card"><CardTitle icon={BriefcaseIcon}>Le quotidien</CardTitle><p>{career.dailyLife}</p></section>
      <section className="card"><CardTitle icon={Wrench}>Compétences</CardTitle><p>{career.skills.join(" · ")}</p></section>
      <section className="grid grid-2">
        <div className="card">
          <CardTitle icon={GraduationCap}>Études</CardTitle>
          <p>{career.diploma}</p>
          <p className="muted meta-item"><Clock size={14} strokeWidth={SW} aria-hidden="true" />{career.studyDuration}</p>
        </div>
        <div className="card"><CardTitle icon={TrendingUp}>Perspectives</CardTitle><p>{career.outlook}</p></div>
        <div className="card">
          <CardTitle icon={Wallet}>Rémunération</CardTitle>
          <p>{career.salaryFcfa}</p>
          <p className="muted">{career.salaryIntl}</p>
        </div>
        <div className="card"><CardTitle icon={TrendingUp}>Évolution</CardTitle><p>{career.progression}</p></div>
      </section>
      <section className="card">
        <CardTitle icon={Users}>Place des femmes</CardTitle>
        <p>{career.womenShare}</p>
      </section>
      <section className="card portrait-card">
        <p className="badge badge-accent">
          <Quote size={14} strokeWidth={SW} aria-hidden="true" />
          {career.portrait.label}
        </p>
        <h2 style={{ marginTop: 10 }}>{career.portrait.role}</h2>
        <blockquote className="portrait-quote">« {career.portrait.quote} »</blockquote>
        <p className="muted">{career.portrait.story}</p>
      </section>
      {formations.length > 0 && (
        <section className="stack">
          <SectionTitle icon={GraduationCap}>Formations liées</SectionTitle>
          {formations.map((formation) => (
            <Link className="card list-link" key={formation.id} href={`/formations/${formation.id}`}>
              <span>{formation.name}</span>
              <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
