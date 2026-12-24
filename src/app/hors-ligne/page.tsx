"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";

const packs = [
  { id: "metiers", label: "Fiches métiers", urls: ["/metiers"] },
  { id: "formations", label: "Formations et bourses", urls: ["/formations"] },
  { id: "conseils", label: "Guides de conseils", urls: ["/conseils"] },
  { id: "test", label: "Test d’orientation", urls: ["/test", "/test/historique"] },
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
      <section className="card">
        <p><strong>État :</strong> {online ? "En ligne" : "Hors ligne"}</p>
        <p><strong>Stockage :</strong> {usage}</p>
        <p><strong>Éléments en cache :</strong> {cached}</p>
        <p className="muted">{catalog.careers.length} fiches métiers disponibles dans l’application.</p>
        <p className="small muted">Packs enregistrés : {savedPacks.length ? savedPacks.join(", ") : "aucun pour le moment"}</p>
      </section>
      <div className="grid grid-2">
        {packs.map((pack) => (
          <button key={pack.id} className="card option" type="button" onClick={() => download(pack)}>
            {savedPacks.includes(pack.id) ? "Déjà téléchargé : " : "Télécharger : "}{pack.label}
          </button>
        ))}
      </div>
      {status && <p className="notice">{status}</p>}
    </div>
  );
}
