"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Check,
  ClipboardCheck,
  Eye,
  GraduationCap,
  Heart,
  Lock,
  MessageCircle,
  Pencil,
  Trash2,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SW } from "@/components/icons";
import type { CatalogKind } from "@/lib/types";

const tabs: { id: CatalogKind; label: string; icon: LucideIcon }[] = [
  { id: "careers", label: "Métiers", icon: Briefcase },
  { id: "formations", label: "Formations", icon: GraduationCap },
  { id: "scholarships", label: "Bourses", icon: Award },
  { id: "guides", label: "Conseils", icon: BookOpen },
  { id: "mentors", label: "Marraines", icon: Users },
];

function viewHref(kind: CatalogKind, id: string) {
  if (kind === "careers") return `/metiers/${id}`;
  if (kind === "formations") return `/formations/${id}`;
  if (kind === "guides") return `/conseils/${id}`;
  if (kind === "mentors") return `/mentorat/${id}`;
  return "/formations";
}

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

  const kpis: { label: string; value: React.ReactNode; icon: LucideIcon; small?: boolean }[] = [
    { label: "Tests terminés", value: history.length, icon: ClipboardCheck },
    { label: "Métiers enregistrés", value: favorites.filter((item) => item.kind === "career").length, icon: Heart },
    { label: "Messages mentorat", value: messages.filter((item) => item.author === "user").length, icon: MessageCircle },
    { label: "Bourses actives", value: catalog.scholarships.length, icon: Award },
    { label: "Profils fréquents", value: topProfiles.join(", ") || "—", icon: BarChart3, small: true },
  ];

  return (
    <div className="page stack admin-page">
      <p className="badge admin-badge"><Lock size={13} strokeWidth={SW} aria-hidden="true" />Espace équipe</p>
      <h1>Tableau de bord MaVoie</h1>
      <p className="lede">Les fiches et les statistiques de cet appareil sont enregistrées dans le navigateur.</p>

      <div className="kpi-grid">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div className="card kpi" key={kpi.label}>
              <span className="icon-tile icon-tile-sm"><Icon size={18} strokeWidth={SW} aria-hidden="true" /></span>
              <span className="muted small">{kpi.label}</span>
              <strong style={kpi.small ? { fontSize: "1rem" } : undefined}>{kpi.value}</strong>
            </div>
          );
        })}
      </div>

      <div className="row admin-tabs" role="tablist" aria-label="Types de fiches">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} role="tab" aria-selected={tab === item.id} className={tab === item.id ? "btn" : "btn-secondary"} type="button" onClick={() => setTab(item.id)}>
              <Icon size={16} strokeWidth={SW} aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="card admin-list">
        <div className="admin-list-head">
          <span>Fiche</span>
          <span>Actions</span>
        </div>
        {rows.map((row) => (
          <div className="admin-row" key={row.id}>
            <span className="admin-row-title">{row.title}</span>
            <span className="admin-actions">
              <Link className="icon-btn" href={viewHref(tab, row.id)} aria-label={`Voir : ${row.title}`} title="Voir">
                <Eye size={18} strokeWidth={SW} aria-hidden="true" />
              </Link>
              <button
                className="icon-btn"
                type="button"
                aria-label={`Modifier : ${row.title}`}
                title="Modifier"
                onClick={() => {
                  const item = (catalog[tab] as Record<string, unknown>[]).find((entry) => entry.id === row.id);
                  setEditing({
                    id: row.id,
                    title: String(item?.title ?? item?.name ?? item?.displayName ?? ""),
                    summary: String(item?.summary ?? item?.bio ?? item?.audience ?? ""),
                  });
                }}
              >
                <Pencil size={18} strokeWidth={SW} aria-hidden="true" />
              </button>
              <button
                className="icon-btn icon-btn-danger"
                type="button"
                aria-label={`Supprimer : ${row.title}`}
                title="Supprimer"
                onClick={() => setPendingDelete({ kind: tab, id: row.id, title: row.title })}
              >
                <Trash2 size={18} strokeWidth={SW} aria-hidden="true" />
              </button>
            </span>
          </div>
        ))}
      </div>

      <Link className="btn-ghost back-link" href="/">
        <ArrowLeft size={16} strokeWidth={SW} aria-hidden="true" />
        Retour à l’application
      </Link>

      {editing && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="edit-title">
          <section className="modal stack">
            <div className="sheet-head">
              <h2 id="edit-title" className="card-title" style={{ margin: 0 }}><Pencil size={18} strokeWidth={SW} aria-hidden="true" /><span>Modifier la fiche</span></h2>
              <button className="icon-btn" type="button" onClick={() => setEditing(null)} aria-label="Fermer" title="Fermer">
                <X size={18} strokeWidth={SW} aria-hidden="true" />
              </button>
            </div>
            <div className="field">
              <label htmlFor="admin-title">Titre</label>
              <input id="admin-title" value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="admin-summary">Résumé</label>
              <textarea id="admin-summary" value={editing.summary} onChange={(event) => setEditing({ ...editing, summary: event.target.value })} />
            </div>
            <div className="row">
              <button className="btn" type="button" onClick={save}><Check size={18} strokeWidth={SW} aria-hidden="true" />Enregistrer</button>
              <button className="btn-secondary" type="button" onClick={() => setEditing(null)}>Annuler</button>
            </div>
          </section>
        </div>
      )}

      {pendingDelete && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-title">
          <div className="modal stack">
            <h2 id="delete-title" className="card-title"><Trash2 size={18} strokeWidth={SW} aria-hidden="true" /><span>Supprimer cette fiche ?</span></h2>
            <p>« {pendingDelete.title} » ne sera plus visible dans l’application.</p>
            <div className="row">
              <button className="btn" type="button" onClick={confirmDelete}><Trash2 size={18} strokeWidth={SW} aria-hidden="true" />Confirmer la suppression</button>
              <button className="btn-secondary" type="button" onClick={() => setPendingDelete(null)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
