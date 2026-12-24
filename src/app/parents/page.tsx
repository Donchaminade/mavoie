import Link from "next/link";
import { ShieldCheck, Users } from "lucide-react";
import { parentArticles } from "@/data/parents";
import { SW } from "@/components/icons";

export default function ParentsPage() {
  return (
    <div className="page stack">
      <h1>Espace parents et tuteurs</h1>
      <p className="lede">Des repères factuels pour comprendre les choix d’orientation et soutenir une fille sans décider à sa place.</p>
      {parentArticles.map((article) => (
        <article className="card" key={article.id}>
          <h2 className="card-title"><Users size={18} strokeWidth={SW} aria-hidden="true" /><span>{article.title}</span></h2>
          <p>{article.body}</p>
        </article>
      ))}
      <Link className="btn-secondary" href="/securite">
        <ShieldCheck size={18} strokeWidth={SW} aria-hidden="true" />
        Lire les règles de sécurité
      </Link>
    </div>
  );
}
