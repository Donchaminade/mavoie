"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  ChevronRight,
  Compass,
  GraduationCap,
  History,
  Lightbulb,
  MessageCircle,
  Rocket,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SectionTitle, SW } from "@/components/icons";
import { goals } from "@/data/quiz";
import { goalIntro, nextQuestion, progressFor, scoreQuiz } from "@/lib/quiz-engine";
import type { QuizGoal, QuizResult } from "@/lib/types";

const goalIcons: Record<QuizGoal, typeof Compass> = {
  discover: Compass,
  studies: GraduationCap,
  career: Briefcase,
  venture: Rocket,
};

export default function TestPage() {
  const { catalog, history, saveResult } = useApp();
  const [goal, setGoal] = useState<QuizGoal | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [order, setOrder] = useState<string[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  const question = goal ? nextQuestion(answers) : null;
  const progress = useMemo(() => progressFor(answers), [answers]);

  async function choose(optionId: string) {
    if (!question || !goal) return;
    const nextAnswers = { ...answers, [question.id]: optionId };
    setAnswers(nextAnswers);
    setOrder([...order.filter((id) => id !== question.id), question.id]);
    if (!nextQuestion(nextAnswers)) {
      const scored = scoreQuiz(goal, nextAnswers);
      const saved: QuizResult = {
        ...scored,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setResult(saved);
      await saveResult(saved);
    }
  }

  function goBack() {
    if (order.length === 0) {
      setGoal(null);
      return;
    }
    const last = order[order.length - 1];
    const next = { ...answers };
    delete next[last];
    // Remove answers to follow-up questions that are no longer on the path.
    const reachable = new Set<string>();
    let current = nextQuestion(next);
    const probe = { ...next };
    while (current) {
      reachable.add(current.id);
      probe[current.id] = probe[current.id] ?? "__probe__";
      current = nextQuestion(probe);
    }
    for (const key of Object.keys(next)) if (!reachable.has(key)) delete next[key];
    setAnswers(next);
    setOrder(order.slice(0, -1).filter((id) => id in next));
  }

  function restart() {
    setGoal(null);
    setAnswers({});
    setOrder([]);
    setResult(null);
  }

  if (result) {
    const mentors = catalog.mentors.filter((mentor) => result.mentorIds.includes(mentor.id));
    return (
      <div className="page stack">
        <p className="badge badge-primary">
          <Sparkles size={14} strokeWidth={SW} aria-hidden="true" />
          Résultat classé
        </p>
        <h1>Mon talent principal et mes dons cachés</h1>
        <section className="card talent-card">
          <div className="card-head">
            <span className="icon-tile icon-tile-primary"><Award size={20} strokeWidth={SW} aria-hidden="true" /></span>
            <p className="badge badge-accent">#1 — Talent principal</p>
          </div>
          <h2 style={{ marginTop: 12 }}>{result.talents[0]?.label}</h2>
          <p>{result.talents[0]?.blurb}</p>
          <p className="muted">Correspondance {result.talents[0]?.score} % · Profil {result.profile}</p>
        </section>
        <section className="stack">
          <SectionTitle icon={Lightbulb}>Dons cachés</SectionTitle>
          {result.talents.slice(1, 4).filter((talent) => talent.score >= 20).length === 0 && (
            <p className="card muted">Tes autres talents sont encore discrets. Tu pourras les préciser en refaisant le test.</p>
          )}
          {result.talents.slice(1, 4).filter((talent) => talent.score >= 20).map((talent, index) => (
            <article className="card rank" key={talent.key}>
              <span className="rank-num">{index + 2}</span>
              <div>
                <h3>{talent.label}</h3>
                <p className="muted small">{talent.blurb}</p>
                <div className="bar" aria-hidden="true"><span style={{ width: `${talent.score}%` }} /></div>
              </div>
              <strong>{talent.score} %</strong>
            </article>
          ))}
        </section>

        <section className="stack">
          <SectionTitle icon={TrendingUp}>Métiers recommandés, du plus juste au moins prioritaire</SectionTitle>
          {result.careers.map((career, index) => (
            <article className="card" key={career.careerId}>
              <div className="row">
                <span className={`badge ${index === 0 ? "badge-primary" : ""}`}>
                  <Briefcase size={14} strokeWidth={SW} aria-hidden="true" />
                  {index === 0 ? `#1 — Meilleure correspondance (${career.match} %)` : `#${index + 1} — ${career.match} %`}
                </span>
              </div>
              <h3 style={{ marginTop: 10 }}>{career.title}</h3>
              <p className="muted">{career.why}</p>
              <Link className="btn-ghost" href={`/metiers/${career.careerId}`}>
                Voir la fiche
                <ArrowRight size={16} strokeWidth={SW} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </section>

        <section className="stack">
          <SectionTitle icon={Users}>Marraines recommandées</SectionTitle>
          <p className="muted">Ces profils correspondent à ton talent principal et au métier classé en premier.</p>
          {mentors.map((mentor) => (
            <article className="card" key={mentor.id}>
              <div className="row">
                <h3>{mentor.displayName}</h3>
                {mentor.verified && (
                  <span className="badge badge-accent">
                    <BadgeCheck size={14} strokeWidth={SW} aria-hidden="true" />
                    Vérifiée
                  </span>
                )}
                {mentor.demo && <span className="badge">Démonstration</span>}
              </div>
              <p className="muted">{mentor.field} · {mentor.city}</p>
              <p>{mentor.bio}</p>
              <Link className="btn" href={`/mentorat/${mentor.id}`}>
                <MessageCircle size={18} strokeWidth={SW} aria-hidden="true" />
                Écrire à cette marraine
              </Link>
            </article>
          ))}
        </section>

        <section className="card">
          <SectionTitle icon={GraduationCap}>Filières d’études associées</SectionTitle>
          <ul className="icon-list">
            {result.studyTracks.map((track) => (
              <li key={track}>
                <ChevronRight size={16} strokeWidth={SW} aria-hidden="true" />
                <span>{track}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="stack cta-stack">
          <button className="btn" type="button" onClick={restart}>
            <RotateCcw size={18} strokeWidth={SW} aria-hidden="true" />
            Refaire le test
          </button>
          <Link className="btn-secondary" href="/test/historique">
            <History size={18} strokeWidth={SW} aria-hidden="true" />
            Voir l’historique
          </Link>
        </div>
      </div>
    );
  }

  if (!goal) {
    return (
      <div className="page stack">
        <h1>Avant de commencer</h1>
        <p className="lede">Choisis ce que tu cherches aujourd’hui. Le test s’adapte ensuite à tes réponses pour révéler tes talents et tes dons cachés.</p>
        <div className="grid grid-2">
          {goals.map((item) => {
            const Icon = goalIcons[item.id] ?? Compass;
            return (
              <button key={item.id} className="card option option-goal" type="button" onClick={() => setGoal(item.id)}>
                <span className="icon-tile"><Icon size={20} strokeWidth={SW} aria-hidden="true" /></span>
                <strong>{item.title}</strong>
                <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
              </button>
            );
          })}
        </div>
        {history.length > 0 && (
          <Link className="btn-secondary" href="/test/historique">
            <History size={18} strokeWidth={SW} aria-hidden="true" />
            Historique de mes résultats
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="page stack">
      <p className="badge">
        {(() => {
          const Icon = goalIcons[goal] ?? Compass;
          return <Icon size={14} strokeWidth={SW} aria-hidden="true" />;
        })()}
        {goals.find((item) => item.id === goal)?.title}
      </p>
      <h1>{question?.scene ?? "Ton parcours"}</h1>
      <p className="lede">{goalIntro(goal)}</p>
      <div>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <span>Question {Math.min(progress.answered + 1, progress.total)} sur {progress.total}</span>
          <span>{progress.percent} %</span>
        </div>
        <div className="progress" aria-hidden="true"><span style={{ width: `${progress.percent}%` }} /></div>
        <p className="small muted">{progress.note}</p>
      </div>
      {question && (
        <section className="stack" aria-labelledby="question-title">
          <h2 id="question-title">{question.prompt}</h2>
          {question.kind === "followup" && (
            <p className="badge badge-accent">
              <Sparkles size={14} strokeWidth={SW} aria-hidden="true" />
              Question complémentaire
            </p>
          )}
          {question.options.map((option) => (
            <button key={option.id} className="option option-answer" type="button" onClick={() => choose(option.id)}>
              <span>{option.label}</span>
              <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="card-chevron" />
            </button>
          ))}
        </section>
      )}
      <div className="row">
        <button className="btn-ghost" type="button" onClick={goBack}>
          <ArrowLeft size={16} strokeWidth={SW} aria-hidden="true" />
          {order.length === 0 ? "Changer d’objectif" : "Question précédente"}
        </button>
      </div>
    </div>
  );
}
