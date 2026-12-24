import { ShieldCheck } from "lucide-react";
import { safetyPoints } from "@/data/parents";
import { SW } from "@/components/icons";

export default function SafetyPage() {
  return (
    <div className="page stack">
      <h1>Sécurité, modération et protection des mineures</h1>
      <p className="lede">MaVoie est pensée pour des utilisatrices parfois mineures. Le cadre ci-dessous s’applique aux échanges, aux données et aux profils de marraines.</p>
      {safetyPoints.map((point) => (
        <article className="card" key={point.title}>
          <h2 className="card-title"><ShieldCheck size={18} strokeWidth={SW} aria-hidden="true" /><span>{point.title}</span></h2>
          <p>{point.body}</p>
        </article>
      ))}
    </div>
  );
}
