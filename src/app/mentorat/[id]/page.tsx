"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";

export default function MentorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog, charter, acceptCharter, messages, sendMentorMessage, reportMentor } = useApp();
  const mentor = catalog.mentors.find((item) => item.id === id);
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("");
  const thread = messages.filter((message) => message.mentorId === id);

  if (!mentor) return <div className="page"><p>Marraine introuvable.</p></div>;

  function send() {
    if (!mentor || body.trim().length < 4) {
      setStatus("Le message est trop court.");
      return;
    }
    sendMentorMessage(mentor.id, body.trim());
    setBody("");
    setStatus("Message envoyé. Il reste visible dans cet échange modéré.");
  }

  function report() {
    if (!mentor) return;
    reportMentor(mentor.id);
    setStatus("Signalement enregistré. L’équipe pourra relire cet échange.");
  }

  return (
    <div className="page stack">
      <Link className="btn-ghost" href="/mentorat">Retour</Link>
      <div className="row">
        <h1>{mentor.displayName}</h1>
        {mentor.verified && <span className="badge badge-accent">Vérifiée</span>}
        {mentor.demo && <span className="badge">Démonstration</span>}
      </div>
      <p className="lede">{mentor.bio}</p>
      <p className="muted">{mentor.availability}</p>

      {!charter ? (
        <section className="card stack">
          <h2>Charte de bonne conduite</h2>
          <p>Je m’engage à rester respectueuse, à ne pas partager d’informations personnelles sensibles, et à signaler tout message déplacé. Les échanges peuvent être relus pour protéger les mineures.</p>
          <button className="btn" type="button" onClick={() => acceptCharter()}>J’accepte la charte</button>
        </section>
      ) : (
        <section className="card stack">
          <h2>Poser une question</h2>
          <div className="field">
            <label htmlFor="message">Ton message</label>
            <textarea id="message" value={body} onChange={(event) => setBody(event.target.value)} maxLength={600} />
          </div>
          <div className="row">
            <button className="btn" type="button" onClick={send}>Envoyer</button>
            <button className="btn-secondary" type="button" onClick={report}>Signaler</button>
          </div>
          {status && <p className="small">{status}</p>}
          <div className="stack">
            {thread.map((message) => (
              <article key={message.id} className="notice">
                <strong>{message.author === "user" ? "Toi" : "MaVoie"}</strong>
                <p>{message.body}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
