"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { goals } from "@/data/quiz";
import { goalIntro, nextQuestion, progressFor, scoreQuiz } from "@/lib/quiz-engine";
import type { QuizGoal, QuizResult } from "@/lib/types";

export default function TestPage() {
  const { catalog, history, saveResult } = useApp();
  const [goal, setGoal] = useState<QuizGoal | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  const question = goal ? nextQuestion(answers) : null;
  const progress = useMemo(() => progressFor(answers), [answers]);

  async function choose(optionId: string) {
    if (!question || !goal) return;
    const nextAnswers = { ...answers, [question.id]: optionId };
    setAnswers(nextAnswers);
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

  function restart() {
    setGoal(null);
    setAnswers({});
    setResult(null);
  }

  if (result) {
    const mentors = catalog.mentors.filter((mentor) => result.mentorIds.includes(mentor.id));
    return (
      <div className="page stack">
        <p className="badge badge-primary">Résultat classé</p>
        <h1>Mon talent principal et mes dons cachés</h1>
        <section className="card">
          <p className="badge badge-accent">#1 — Talent principal</p>
          <h2 style={{ marginTop: 10 }}>{result.talents[0]?.label}</h2>
          <p>{result.talents[0]?.blurb}</p>
          <p className="muted">Correspondance {result.talents[0]?.score} % · Profil {result.profile}</p>
        </section>
        <section className="stack">
          <h2>Dons cachés</h2>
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
          <h2>Métiers recommandés, du plus juste au moins prioritaire</h2>
          {result.careers.map((career, index) => (
            <article className="card" key={career.careerId}>
              <div className="row">
                <span className="badge badge-primary">
                  {index === 0 ? `#1 — Meilleure correspondance (${career.match} %)` : `#${index + 1} — ${career.match} %`}
                </span>
              </div>
              <h3 style={{ marginTop: 10 }}>{career.title}</h3>
              <p className="muted">{career.why}</p>
              <Link className="btn-ghost" href={`/metiers/${career.careerId}`}>Voir la fiche</Link>
            </article>
          ))}
        </section>

        <section className="stack">
          <h2>Marraines recommandées</h2>
          <p className="muted">Ces profils correspondent à ton talent principal et au métier classé en premier.</p>
          {mentors.map((mentor) => (
            <article className="card" key={mentor.id}>
              <div className="row">
                <h3>{mentor.displayName}</h3>
                {mentor.verified && <span className="badge badge-accent">Vérifiée</span>}
                {mentor.demo && <span className="badge">Démonstration</span>}
              </div>
              <p className="muted">{mentor.field} · {mentor.city}</p>
              <p>{mentor.bio}</p>
              <Link className="btn" href={`/mentorat/${mentor.id}`}>Écrire à cette marraine</Link>
            </article>
          ))}
        </section>

        <section className="card">
          <h2>Filières d’études associées</h2>
          <ul>
            {result.studyTracks.map((track) => <li key={track}>{track}</li>)}
          </ul>
        </section>

        <div className="row">
          <button className="btn" type="button" onClick={restart}>Refaire le test</button>
          <Link className="btn-secondary" href="/test/historique">Voir l’historique</Link>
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
          {goals.map((item) => (
            <button key={item.id} className="card option" type="button" onClick={() => setGoal(item.id)}>
              <strong>{item.title}</strong>
            </button>
          ))}
        </div>
        {history.length > 0 && (
          <Link className="btn-secondary" href="/test/historique">Historique de mes résultats</Link>
        )}
      </div>
    );
  }

  return (
    <div className="page stack">
      <p className="badge">{goals.find((item) => item.id === goal)?.title}</p>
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
          {question.kind === "followup" && <p className="badge badge-accent">Question complémentaire</p>}
          {question.options.map((option) => (
            <button key={option.id} className="option" type="button" onClick={() => choose(option.id)}>
              {option.label}
            </button>
          ))}
        </section>
      )}
    </div>
  );
}
