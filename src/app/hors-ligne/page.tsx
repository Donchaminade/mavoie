"use client";

import { useEffect, useState } from "react";
import { BookOpen, Briefcase, CheckCircle2, Download, GraduationCap, HardDrive, Compass, Wifi, WifiOff, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SW } from "@/components/icons";

const packs: { id: string; label: string; urls: string[]; icon: LucideIcon }[] = [
  { id: "metiers", label: "Fiches métiers", urls: ["/metiers"], icon: Briefcase },
  { id: "formations", label: "Formations et bourses", urls: ["/formations"], icon: GraduationCap },
  { id: "conseils", label: "Guides de conseils", urls: ["/conseils"], icon: BookOpen },
  { id: "test", label: "Test d’orientation", urls: ["/test", "/test/historique"], icon: Compass },
];

export default function OfflinePage() {
  const { online, catalog, packs: savedPacks, savePack } = useApp();
  const [cached, setCached] = useState(0);
  const [usage, setUsage] = useState("Estimation indisponible");
  const [status, setStatus] = useState("");

  useEffect(() => {
    navigator.serviceWorker?.ready.then((registration) => {
      registration.active?.postMessage({ type: "CACHE_STATUS" });
    });
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "CACHE_STATUS") setCached(event.data.count ?? 0);
      if (event.data?.type === "CACHE_DONE") setStatus(`Pack « ${event.data.pack} » enregistré.`);
    };
    navigator.serviceWorker?.addEventListener("message", onMessage);
    navigator.storage?.estimate?.().then((estimate) => {
      if (estimate.usage) setUsage(`${Math.round(estimate.usage / 1024)} Ko utilisés sur cet appareil`);
    });
    return () => navigator.serviceWorker?.removeEventListener("message", onMessage);
  }, []);

  async function download(pack: (typeof packs)[number]) {
    savePack(pack.id);
    const registration = await navigator.serviceWorker?.ready;
    registration?.active?.postMessage({ type: "CACHE_URLS", urls: pack.urls, pack: pack.label });
    setStatus(`Téléchargement de « ${pack.label} »…`);
  }

  return (
    <div className="page stack">
      <h1>Mode hors-ligne</h1>
      <p className="lede">Les fiches, le test et ton parcours restent sur cet appareil. Tu peux aussi mettre des pages en cache pour les rouvrir sans réseau.</p>
      <section className="card stack">
        <p className="meta-item">
          {online ? <Wifi size={16} strokeWidth={SW} aria-hidden="true" /> : <WifiOff size={16} strokeWidth={SW} aria-hidden="true" />}
          <strong>État :</strong> {online ? "En ligne" : "Hors ligne"}
        </p>
        <p className="meta-item"><HardDrive size={16} strokeWidth={SW} aria-hidden="true" /><strong>Stockage :</strong> {usage}</p>
        <p className="meta-item"><Download size={16} strokeWidth={SW} aria-hidden="true" /><strong>Éléments en cache :</strong> {cached}</p>
        <p className="muted">{catalog.careers.length} fiches métiers disponibles dans l’application.</p>
        <p className="small muted">Packs enregistrés : {savedPacks.length ? savedPacks.join(", ") : "aucun pour le moment"}</p>
      </section>
      <div className="grid grid-2">
        {packs.map((pack) => {
          const Icon = pack.icon;
          const saved = savedPacks.includes(pack.id);
          return (
            <button key={pack.id} className="card option pack-option" type="button" onClick={() => download(pack)}>
              <span className={`icon-tile ${saved ? "icon-tile-accent" : ""}`}><Icon size={20} strokeWidth={SW} aria-hidden="true" /></span>
              <span className="pack-text">
                <strong>{pack.label}</strong>
                <span className="small muted meta-item">
                  {saved ? <CheckCircle2 size={14} strokeWidth={SW} aria-hidden="true" /> : <Download size={14} strokeWidth={SW} aria-hidden="true" />}
                  {saved ? "Déjà téléchargé" : "Télécharger"}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {status && <p className="notice notice-icon"><CheckCircle2 size={18} strokeWidth={SW} aria-hidden="true" /><span>{status}</span></p>}
    </div>
  );
}
