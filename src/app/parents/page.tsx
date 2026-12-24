import Link from "next/link";
import { parentArticles } from "@/data/parents";

export default function ParentsPage() {
  return (
    <div className="page stack">
      <h1>Espace parents et tuteurs</h1>
      <p className="lede">Des repères factuels pour comprendre les choix d’orientation et soutenir une fille sans décider à sa place.</p>
      {parentArticles.map((article) => (
        <article className="card" key={article.id}>
          <h2>{article.title}</h2>
          <p>{article.body}</p>
        </article>
      ))}
      <Link className="btn-secondary" href="/securite">Lire les règles de sécurité</Link>
    </div>
  );
}
