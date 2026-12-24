"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Download,
  Lock,
  MonitorDown,
  PlusSquare,
  Share,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { SW } from "@/components/icons";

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

function Step({ index, icon: Icon, children }: { index: number; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="step">
      <span className="step-num" aria-hidden="true">
        <Icon size={18} strokeWidth={SW} />
      </span>
      <p><span className="step-index">{index}.</span> {children}</p>
    </div>
  );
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
        <div className="gate-icon" aria-hidden="true">
          <Smartphone size={24} strokeWidth={SW} />
        </div>
        <h1 id="gate-title">Installe MaVoie pour continuer</h1>
        <p className="lede">
          MaVoie s’utilise comme une application installée. Cela permet de retrouver ton parcours, tes talents et tes fiches même avec peu de réseau.
        </p>

        {platform === "prompt" && (
          <div className="stack" style={{ marginTop: 20 }}>
            <button className="btn" type="button" onClick={installNow} disabled={installing}>
              <Download size={18} strokeWidth={SW} aria-hidden="true" />
              Installer MaVoie maintenant
            </button>
            <p className="small muted">L’installation ouvre l’application depuis ton écran d’accueil.</p>
          </div>
        )}

        {platform === "ios" && (
          <>
            <div className="steps" aria-label="Étapes d’installation sur iPhone">
              <Step index={1} icon={Share}>Appuyez sur Partager ↑</Step>
              <Step index={2} icon={PlusSquare}>Choisissez « Sur l’écran d’accueil »</Step>
              <Step index={3} icon={CheckCircle2}>Appuyez sur Ajouter, puis ouvrez MaVoie depuis votre écran d’accueil</Step>
            </div>
            <p className="small muted gate-hint">
              <Smartphone size={16} strokeWidth={SW} aria-hidden="true" />
              Une fois installée, ouvre MaVoie depuis l’icône sur ton écran d’accueil.
            </p>
          </>
        )}

        {platform === "desktop" && (
          <>
            <div className="steps" aria-label="Étapes d’installation sur ordinateur">
              <Step index={1} icon={Download}>Dans la barre d’adresse, clique sur l’icône d’installation, souvent un écran avec une flèche.</Step>
              <Step index={2} icon={MonitorDown}>Si tu ne la vois pas, ouvre le menu du navigateur et choisis « Installer MaVoie » ou « Installer l’application ».</Step>
              <Step index={3} icon={CheckCircle2}>Confirme l’installation, puis ouvre MaVoie depuis l’icône installée.</Step>
            </div>
          </>
        )}

        <div className="gate-team">
          <p className="small muted">
            L’équipe projet peut ouvrir l’espace d’administration depuis un ordinateur.
          </p>
          <a className="btn-ghost" href="/admin">
            <Lock size={16} strokeWidth={SW} aria-hidden="true" />
            Espace équipe
          </a>
        </div>
      </section>
    </div>
  );
}
