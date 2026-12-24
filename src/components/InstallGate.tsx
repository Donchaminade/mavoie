"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandaloneMode(): boolean {
  const media = window.matchMedia("(display-mode: standalone)").matches;
  const iosStandalone = "standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
  return media || iosStandalone;
}

function isIosSafari(): boolean {
  const ua = window.navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const webkit = /WebKit/.test(ua);
  const criOS = /CriOS|FxiOS|EdgiOS/.test(ua);
  return iOS && webkit && !criOS;
}

export function InstallGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [installing, setInstalling] = useState(false);

  const admin = pathname.startsWith("/admin");

  useEffect(() => {
    const preview = searchParams.get("standalone") === "1" || sessionStorage.getItem("mavoie-standalone") === "1";
    if (searchParams.get("standalone") === "1") sessionStorage.setItem("mavoie-standalone", "1");
    const standalone = isStandaloneMode() || preview;
    setUnlocked(standalone);
    setIos(isIosSafari());
    setReady(true);

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setUnlocked(true);
      setDeferred(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    const media = window.matchMedia("(display-mode: standalone)");
    const onChange = () => {
      if (isStandaloneMode()) setUnlocked(true);
    };
    media.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      media.removeEventListener("change", onChange);
    };
  }, [searchParams]);

  const platform = useMemo(() => {
    if (ios) return "ios";
    if (deferred) return "prompt";
    return "desktop";
  }, [deferred, ios]);

  if (admin) {
    return (
      <div className="phone-stage">
        <div className="phone-shell">{children}</div>
      </div>
    );
  }
  if (!ready) {
    return (
      <div className="gate" role="status" aria-live="polite">
        <p>Ouverture de MaVoie…</p>
      </div>
    );
  }
  if (unlocked) return <>{children}</>;

  async function installNow() {
    if (!deferred) return;
    setInstalling(true);
    await deferred.prompt();
    const choice = await deferred.userChoice;
    setInstalling(false);
    if (choice.outcome === "accepted") setUnlocked(true);
  }

  return (
    <div className="gate">
      <section className="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-title">
        <div className="brand" style={{ marginBottom: 16 }}>
          <span className="brand-mark" aria-hidden="true">M</span>
          MaVoie
        </div>
        <h1 id="gate-title">Installe MaVoie pour continuer</h1>
        <p className="lede">
          MaVoie s’utilise comme une application installée. Cela permet de retrouver ton parcours, tes talents et tes fiches même avec peu de réseau.
        </p>

        {platform === "prompt" && (
          <div className="stack" style={{ marginTop: 20 }}>
            <button className="btn" type="button" onClick={installNow} disabled={installing}>
              Installer MaVoie maintenant
            </button>
            <p className="small muted">L’installation ouvre l’application depuis ton écran d’accueil.</p>
          </div>
        )}

        {platform === "ios" && (
          <div className="steps" aria-label="Étapes d’installation sur iPhone">
            <div className="step"><span className="step-num">1</span><p>Appuyez sur Partager ↑</p></div>
            <div className="step"><span className="step-num">2</span><p>Choisissez « Sur l’écran d’accueil »</p></div>
            <div className="step"><span className="step-num">3</span><p>Appuyez sur Ajouter, puis ouvrez MaVoie depuis votre écran d’accueil</p></div>
          </div>
        )}

        {platform === "desktop" && (
          <div className="steps" aria-label="Étapes d’installation sur ordinateur">
            <div className="step"><span className="step-num">1</span><p>Dans la barre d’adresse, clique sur l’icône d’installation, souvent un écran avec une flèche.</p></div>
            <div className="step"><span className="step-num">2</span><p>Si tu ne la vois pas, ouvre le menu du navigateur et choisis « Installer MaVoie » ou « Installer l’application ».</p></div>
            <div className="step"><span className="step-num">3</span><p>Confirme l’installation, puis ouvre MaVoie depuis l’icône installée.</p></div>
          </div>
        )}

        <p className="small muted" style={{ marginTop: 16 }}>
          L’équipe projet peut ouvrir l’espace d’administration depuis un ordinateur.
        </p>
        <a className="btn-ghost" href="/admin">Espace équipe</a>
      </section>
    </div>
  );
}
