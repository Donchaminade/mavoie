"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/components/AppProvider";
import type { CatalogKind } from "@/lib/types";

const tabs: { id: CatalogKind; label: string }[] = [
  { id: "careers", label: "Métiers" },
  { id: "formations", label: "Formations" },
  { id: "scholarships", label: "Bourses" },
  { id: "guides", label: "Conseils" },
  { id: "mentors", label: "Marraines" },
];

export default function AdminPage() {
  const { catalog, history, favorites, messages, saveCatalogEdit, deleteCatalogItem } = useApp();
  const [tab, setTab] = useState<CatalogKind>("careers");
  const [editing, setEditing] = useState<Record<string, string> | null>(null);
  const [pendingDelete, setPendingDelete] = useState<{ kind: CatalogKind; id: string; title: string } | null>(null);

  const profileCounts = history.reduce<Record<string, number>>((acc, item) => {
    acc[item.profile] = (acc[item.profile] ?? 0) + 1;
    return acc;
  }, {});
  const topProfiles = Object.entries(profileCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([profile]) => profile);

  const rows = useMemo(() => {
    return (catalog[tab] as { id: string; title?: string; name?: string; displayName?: string }[]).map((item) => ({
      id: item.id,
      title: item.title || item.name || item.displayName || item.id,
    }));
  }, [catalog, tab]);

  function save() {
    if (!editing) return;
    saveCatalogEdit({ kind: tab, id: editing.id, title: editing.title, summary: editing.summary });
    setEditing(null);
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    deleteCatalogItem(pendingDelete.kind, pendingDelete.id);
    setPendingDelete(null);
  }

  return (
    <div className="page stack">
      <p className="badge">Espace équipe</p>
      <h1>Tableau de bord MaVoie</h1>
      <p className="lede">Les fiches et les statistiques de cet appareil sont enregistrées dans le navigateur.</p>

      <div className="kpi-grid">
        <div className="card kpi"><span className="muted">Tests terminés</span><strong>{history.length}</strong></div>
        <div className="card kpi"><span className="muted">Métiers enregistrés</span><strong>{favorites.filter((item) => item.kind === "career").length}</strong></div>
        <div className="card kpi"><span className="muted">Messages mentorat</span><strong>{messages.filter((item) => item.author === "user").length}</strong></div>
        <div className="card kpi"><span className="muted">Bourses actives</span><strong>{catalog.scholarships.length}</strong></div>
        <div className="card kpi">
          <span className="muted">Profils fréquents</span>
          <strong style={{ fontSize: "1rem" }}>{topProfiles.join(", ") || "—"}</strong>
        </div>
      </div>

      <div className="row">
        {tabs.map((item) => (
          <button key={item.id} className={tab === item.id ? "btn" : "btn-secondary"} type="button" onClick={() => setTab(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="table-wrap card">
        <table>
          <thead>
            <tr><th>Fiche</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.title}</td>
                <td className="row">
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={() => {
                      const item = (catalog[tab] as Record<string, unknown>[]).find((entry) => entry.id === row.id);
                      setEditing({
                        id: row.id,
                        title: String(item?.title ?? item?.name ?? item?.displayName ?? ""),
                        summary: String(item?.summary ?? item?.bio ?? item?.audience ?? ""),
                      });
                    }}
                  >
                    Modifier
                  </button>
                  <button className="btn-ghost" type="button" onClick={() => setPendingDelete({ kind: tab, id: row.id, title: row.title })}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="edit-title">
          <section className="modal stack">
            <h2 id="edit-title">Modifier la fiche</h2>
            <div className="field">
              <label htmlFor="admin-title">Titre</label>
              <input id="admin-title" value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="admin-summary">Résumé</label>
              <textarea id="admin-summary" value={editing.summary} onChange={(event) => setEditing({ ...editing, summary: event.target.value })} />
            </div>
            <div className="row">
              <button className="btn" type="button" onClick={save}>Enregistrer</button>
              <button className="btn-secondary" type="button" onClick={() => setEditing(null)}>Annuler</button>
            </div>
          </section>
        </div>
      )}

      {pendingDelete && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-title">
          <div className="modal stack">
            <h2 id="delete-title">Supprimer cette fiche ?</h2>
            <p>« {pendingDelete.title} » ne sera plus visible dans l’application.</p>
            <div className="row">
              <button className="btn" type="button" onClick={confirmDelete}>Confirmer la suppression</button>
              <button className="btn-secondary" type="button" onClick={() => setPendingDelete(null)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
