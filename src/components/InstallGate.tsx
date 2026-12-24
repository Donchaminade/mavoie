"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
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

declare global {
  interface Window {
    __mavoieInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

function isStandaloneMode(): boolean {
  const media = window.matchMedia("(display-mode: standalone)").matches;
  const iosStandalone = "standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
  return media || iosStandalone;
}

function isIosDevice(): boolean {
  const ua = window.navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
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
  const [showHelp, setShowHelp] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const helpRef = useRef<HTMLDivElement | null>(null);

  const admin = pathname.startsWith("/admin");

  useEffect(() => {
    const preview = searchParams.get("standalone") === "1" || sessionStorage.getItem("mavoie-standalone") === "1";
    if (searchParams.get("standalone") === "1") sessionStorage.setItem("mavoie-standalone", "1");
    const standalone = isStandaloneMode() || preview;
    setUnlocked(standalone);
    setIos(isIosDevice());
    // Événement capturé très tôt par le script inline de layout.tsx
    if (window.__mavoieInstallPrompt) setDeferred(window.__mavoieInstallPrompt);
    setReady(true);

    const onPrompt = (event: Event) => {
      event.preventDefault();
      window.__mavoieInstallPrompt = event as BeforeInstallPromptEvent;
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onEarly = () => {
      if (window.__mavoieInstallPrompt) setDeferred(window.__mavoieInstallPrompt);
    };
    const onInstalled = () => {
      setUnlocked(true);
      setDeferred(null);
      window.__mavoieInstallPrompt = null;
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("mavoie:installprompt", onEarly);
    window.addEventListener("appinstalled", onInstalled);
    const media = window.matchMedia("(display-mode: standalone)");
    const onChange = () => {
      if (isStandaloneMode()) setUnlocked(true);
    };
    media.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("mavoie:installprompt", onEarly);
      window.removeEventListener("appinstalled", onInstalled);
      media.removeEventListener("change", onChange);
    };
  }, [searchParams]);

  useEffect(() => {
    if (showHelp && helpRef.current) {
      helpRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [showHelp]);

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
    const promptEvent = deferred ?? window.__mavoieInstallPrompt ?? null;
    setFeedback(null);
    if (promptEvent) {
      setInstalling(true);
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice.outcome === "accepted") {
          setUnlocked(true);
        } else {
          setFeedback("Installation annulée. Appuie à nouveau sur « Installer Maintenant » quand tu es prête.");
        }
      } catch {
        setShowHelp(true);
      } finally {
        setInstalling(false);
        setDeferred(null);
        window.__mavoieInstallPrompt = null;
      }
      return;
    }
    setShowHelp(true);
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

        <div className="stack gate-install">
          <button className="btn btn-install" type="button" onClick={installNow} disabled={installing}>
            <Download size={20} strokeWidth={SW} aria-hidden="true" />
            {installing ? "Installation…" : "Installer Maintenant"}
          </button>
          <p className="small muted">L’installation ajoute MaVoie à ton écran d’accueil.</p>
          {feedback && (
            <p className="small gate-feedback" role="status" aria-live="polite">{feedback}</p>
          )}
        </div>

        {showHelp && ios && (
          <div className="gate-help" ref={helpRef} aria-live="polite">
            <h2>Sur iPhone</h2>
            <div className="steps" aria-label="Étapes d’installation sur iPhone">
              <Step index={1} icon={Share}>Appuie sur Partager ↑ en bas de Safari</Step>
              <Step index={2} icon={PlusSquare}>Choisis « Sur l’écran d’accueil »</Step>
              <Step index={3} icon={CheckCircle2}>Appuie sur Ajouter, puis ouvre MaVoie depuis ton écran d’accueil</Step>
            </div>
          </div>
        )}

        {showHelp && !ios && (
          <div className="gate-help" ref={helpRef} aria-live="polite">
            <h2>Installer depuis ton navigateur</h2>
            <div className="steps" aria-label="Étapes d’installation">
              <Step index={1} icon={Download}>Dans la barre d’adresse, appuie sur l’icône d’installation, souvent un écran avec une flèche.</Step>
              <Step index={2} icon={MonitorDown}>Si tu ne la vois pas, ouvre le menu du navigateur (⋮) et choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».</Step>
              <Step index={3} icon={CheckCircle2}>Confirme, puis ouvre MaVoie depuis l’icône installée.</Step>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
