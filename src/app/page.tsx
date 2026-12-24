"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  Bookmark,
  BookOpen,
  Briefcase,
  Calendar,
  ChevronRight,
  ClipboardCheck,
  Compass,
  GraduationCap,
  HardDrive,
  Heart,
  History,
  Lightbulb,
  Lock,
  RotateCcw,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SectionTitle, SW, sectorIcon } from "@/components/icons";
import { goals as quizGoals } from "@/data/quiz";

const quickAccess = [
  { href: "/metiers", label: "Métiers", icon: Briefcase },
  { href: "/formations", label: "Formations & bourses", icon: GraduationCap },
  { href: "/mentorat", label: "Mentorat", icon: Users },
  { href: "/conseils", label: "Conseils", icon: BookOpen },
  { href: "/parents", label: "Parents", icon: Users },
  { href: "/hors-ligne", label: "Hors-ligne", icon: HardDrive },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

export default function HomePage() {
  const { catalog, history, goals, favorites, reminders, packs } = useApp();
  const latest = history[0];
  const featured = catalog.careers.filter((career) =>
    ["ingenieure-logiciel", "ingenieure-solaire", "cybersecurite", "soudeuse", "entrepreneure", "data-ia"].includes(career.id),
  );
  const done = goals.filter((goal) => goal.done).length;
  const percent = goals.length ? Math.round((done / goals.length) * 100) : 0;
  const favCareers = favorites.filter((item) => item.kind === "career").length;
  const favFormations = favorites.filter((item) => item.kind === "formation");
  const hidden = latest ? latest.talents.slice(1, 4).filter((talent) => talent.score >= 20) : [];

  const activity = [
    ...goals.map((goal) => ({
      key: `goal-${goal.id}`,
      at: goal.createdAt,
      href: "/parcours",
      icon: goal.done ? Target : Target,
      text: goal.done ? `Objectif terminé : ${goal.title}` : `Objectif ajouté : ${goal.title}`,
    })),
    ...favFormations.map((item) => {
      const formation = catalog.formations.find((f) => f.id === item.itemId);
      return formation
        ? { key: `fav-${item.itemId}`, at: "", href: `/formations/${formation.id}`, icon: Bookmark, text: `Formation enregistrée : ${formation.name}` }
        : null;
    }),
    ...favorites
      .filter((item) => item.kind === "career")
      .map((item) => {
        const career = catalog.careers.find((c) => c.id === item.itemId);
        return career
          ? { key: `fav-${item.itemId}`, at: "", href: `/metiers/${career.id}`, icon: Heart, text: `Métier enregistré : ${career.title}` }
          : null;
      }),
  ]
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 4);

  const hour = new Date().getHours();
  const greeting = hour >= 18 || hour < 5 ? "Bonsoir" : "Bonjour";

  return (
    <div className="page home-dash">
      <section className="dash-head">
        <p className="eyebrow">{greeting}</p>
        <h1>{latest ? "Continue ton parcours." : "Découvre tes talents, y compris tes dons cachés."}</h1>
        <p className="lede">
          {latest
            ? "Retrouve ton bilan, tes statistiques et ton historique, puis avance étape par étape."
            : "MaVoie t’aide à mieux te connaître, puis à relier ce que tu aimes à des métiers concrets."}
        </p>
        <div className="row dash-cta">
          <Link className="btn" href="/test">
            {latest ? <RotateCcw size={18} strokeWidth={SW} aria-hidden="true" /> : <Compass size={18} strokeWidth={SW} aria-hidden="true" />}
            {latest ? "Refaire le test" : "Faire le test"}
          </Link>
          <Link className="btn-secondary" href="/metiers">
            <Briefcase size={18} strokeWidth={SW} aria-hidden="true" />
            Explorer les métiers
          </Link>
        </div>
      </section>

      <section className="dash-section" aria-labelledby="stats-title">
        <h2 id="stats-title" className="section-title"><TrendingUp size={20} strokeWidth={SW} aria-hidden="true" /><span>Statistiques</span></h2>
        <div className="kpi-grid">
          <Link className="card kpi kpi-link" href="/test/historique">
            <span className="icon-tile icon-tile-sm"><ClipboardCheck size={18} strokeWidth={SW} aria-hidden="true" /></span>
            <strong>{history.length}</strong>
            <span className="muted small">Test{history.length > 1 ? "s" : ""} réalisé{history.length > 1 ? "s" : ""}</span>
          </Link>
          <Link className="card kpi kpi-link" href="/parcours">
            <span className="icon-tile icon-tile-sm icon-tile-accent"><Target size={18} strokeWidth={SW} aria-hidden="true" /></span>
            <strong>{percent} %</strong>
            <span className="muted small">Progression parcours</span>
            <span className="progress progress-thin" aria-hidden="true"><span style={{ width: `${percent}%` }} /></span>
          </Link>
          <Link className="card kpi kpi-link" href="/parcours">
            <span className="icon-tile icon-tile-sm"><Heart size={18} strokeWidth={SW} aria-hidden="true" /></span>
            <strong>{favCareers}</strong>
            <span className="muted small">Métier{favCareers > 1 ? "s" : ""} favori{favCareers > 1 ? "s" : ""}</span>
          </Link>
          <Link className="card kpi kpi-link" href="/formations">
            <span className="icon-tile icon-tile-sm icon-tile-accent"><Bell size={18} strokeWidth={SW} aria-hidden="true" /></span>
            <strong>{reminders.length}<span className="kpi-sep"> · </span>{packs.length}</strong>
            <span className="muted small">Rappels actifs</span>
            <span className="muted small">{packs.length} pack{packs.length > 1 ? "s" : ""} hors-ligne</span>
          </Link>
        </div>
      </section>

      <section className="dash-section" aria-labelledby="bilan-title">
        <h2 id="bilan-title" className="section-title"><Award size={20} strokeWidth={SW} aria-hidden="true" /><span>Mon bilan d’orientation</span></h2>
        {latest ? (
          <div className="card stack bilan-card">
            <div className="card-head">
              <span className="icon-tile icon-tile-primary"><Award size={20} strokeWidth={SW} aria-hidden="true" /></span>
              <span className="badge badge-accent">#1 — Talent principal</span>
            </div>
            <div>
              <h3 className="bilan-talent">{latest.talents[0]?.label}</h3>
              <p className="muted small">Correspondance {latest.talents[0]?.score} % · Profil {latest.profile}</p>
            </div>
            {hidden.length > 0 && (
              <div className="stack bilan-hidden">
                <p className="small bilan-label"><Lightbulb size={15} strokeWidth={SW} aria-hidden="true" />Dons cachés</p>
                {hidden.map((talent) => (
                  <div className="bilan-bar-row" key={talent.key}>
                    <div className="bilan-bar-head">
                      <span>{talent.label}</span>
                      <span className="muted">{talent.score} %</span>
                    </div>
                    <div className="bar" aria-hidden="true"><span style={{ width: `${talent.score}%` }} /></div>
                  </div>
                ))}
              </div>
            )}
            <div className="bilan-career">
              <span className="icon-tile icon-tile-sm"><Briefcase size={18} strokeWidth={SW} aria-hidden="true" /></span>
              <div>
                <p className="small muted">#1 Métier recommandé</p>
                <strong>{latest.careers[0]?.title}</strong>
                <span className="muted small"> · {latest.careers[0]?.match} %</span>
              </div>
            </div>
            <div className="row">
              <Link className="btn" href="/test/historique">
                Voir le bilan complet
                <ArrowRight size={16} strokeWidth={SW} aria-hidden="true" />
              </Link>
              <Link className="btn-ghost" href="/test">
                <RotateCcw size={16} strokeWidth={SW} aria-hidden="true" />
                Refaire le test
              </Link>
            </div>
          </div>
        ) : (
          <div className="card stack bilan-card">
            <div className="card-head">
              <span className="icon-tile"><Lock size={20} strokeWidth={SW} aria-hidden="true" /></span>
              <span className="badge">Bilan à débloquer</span>
            </div>
            <h3 className="bilan-talent">Ton bilan apparaîtra ici après le test</h3>
            <ul className="unlock-list">
              <li><Award size={16} strokeWidth={SW} aria-hidden="true" /><span>Ton talent principal, classé #1</span></li>
              <li><Lightbulb size={16} strokeWidth={SW} aria-hidden="true" /><span>Tes dons cachés avec leur score</span></li>
              <li><Briefcase size={16} strokeWidth={SW} aria-hidden="true" /><span>Tes métiers recommandés, du plus juste au moins prioritaire</span></li>
            </ul>
            <Link className="btn" href="/test">
              <Compass size={18} strokeWidth={SW} aria-hidden="true" />
              Commencer mon test
            </Link>
          </div>
        )}
      </section>

      <section className="dash-section" aria-labelledby="history-title">
        <div className="section-head-row">
          <h2 id="history-title" className="section-title"><History size={20} strokeWidth={SW} aria-hidden="true" /><span>Historique récent</span></h2>
          {history.length > 0 && (
            <Link className="small section-more" href="/test/historique">
              Tout voir
              <ChevronRight size={14} strokeWidth={SW} aria-hidden="true" />
            </Link>
          )}
        </div>
        <div className="card activity-card">
          {history.length === 0 && activity.length === 0 ? (
            <div className="empty-state">
              <span className="icon-tile"><History size={20} strokeWidth={SW} aria-hidden="true" /></span>
              <p className="muted small">Aucun historique pour le moment. Tes tests, objectifs et favoris apparaîtront ici.</p>
            </div>
          ) : (
            <ul className="activity-list">
              {history.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <Link className="activity-row" href="/test/historique">
                    <span className="icon-tile icon-tile-sm"><Compass size={18} strokeWidth={SW} aria-hidden="true" /></span>
                    <span className="activity-text">
                      <strong>{item.talents[0]?.label}</strong>
                      <span className="small muted">
                        {formatDate(item.createdAt)} · {quizGoals.find((goal) => goal.id === item.goal)?.title}
                      </span>
                      <span className="small muted">Métier #1 : {item.careers[0]?.title} ({item.careers[0]?.match} %)</span>
                    </span>
                    <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
                  </Link>
                </li>
              ))}
              {activity.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.key}>
                    <Link className="activity-row" href={item.href}>
                      <span className="icon-tile icon-tile-sm icon-tile-accent"><Icon size={18} strokeWidth={SW} aria-hidden="true" /></span>
                      <span className="activity-text">
                        <span>{item.text}</span>
                        {item.at && <span className="small muted">{formatDate(item.at)}</span>}
                      </span>
                      <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="dash-section" aria-labelledby="quick-title">
        <h2 id="quick-title" className="section-title"><Bookmark size={20} strokeWidth={SW} aria-hidden="true" /><span>Accès rapides</span></h2>
        <nav className="quick-grid quick-grid-3" aria-label="Accès rapide">
          {quickAccess.map((item) => {
            const Icon = item.icon;
            return (
              <Link className="quick-item" key={item.href} href={item.href}>
                <span className="icon-tile"><Icon size={20} strokeWidth={SW} aria-hidden="true" /></span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </section>

      <section className="dash-section">
        <SectionTitle icon={Briefcase}>Métiers où les femmes sont encore trop peu nombreuses</SectionTitle>
        <div className="grid grid-3" style={{ marginTop: 14 }}>
          {featured.map((career) => {
            const Icon = sectorIcon(career.sector);
            return (
              <Link className="card card-link" key={career.id} href={`/metiers/${career.id}`}>
                <div className="card-head">
                  <span className="icon-tile"><Icon size={20} strokeWidth={SW} aria-hidden="true" /></span>
                  <span className="badge">{career.sector}</span>
                  <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
                </div>
                <h3 style={{ marginTop: 10 }}>{career.title}</h3>
                <p className="muted small">{career.summary}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dash-section">
        <div className="card">
          <SectionTitle icon={Calendar}>Prochaines dates</SectionTitle>
          <div className="stack">
            {[...catalog.events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3).map((event) => (
              <div className="event-line" key={event.id}>
                <Calendar size={16} strokeWidth={SW} aria-hidden="true" className="line-icon" />
                <div>
                  <strong>{event.title}</strong>
                  <p className="small muted">{event.date} · {event.place}</p>
                </div>
              </div>
            ))}
          </div>
          <Link className="btn-ghost" href="/formations">
            Voir le calendrier
            <ArrowRight size={16} strokeWidth={SW} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
