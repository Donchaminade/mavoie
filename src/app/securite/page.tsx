import { safetyPoints } from "@/data/parents";

export default function SafetyPage() {
  return (
    <div className="page stack">
      <h1>Sécurité, modération et protection des mineures</h1>
      <p className="lede">MaVoie est pensée pour des utilisatrices parfois mineures. Le cadre ci-dessous s’applique aux échanges, aux données et aux profils de marraines.</p>
      {safetyPoints.map((point) => (
        <article className="card" key={point.title}>
          <h2>{point.title}</h2>
          <p>{point.body}</p>
        </article>
      ))}
    </div>
  );
}
