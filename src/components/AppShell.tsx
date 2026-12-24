"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  ChevronRight,
  Compass,
  GraduationCap,
  Home,
  LayoutGrid,
  HardDrive,
  Route,
  ShieldCheck,
  Users,
  Wifi,
  WifiOff,
  X,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SW } from "@/components/icons";

const secondary: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/formations", label: "Formations", icon: GraduationCap },
  { href: "/conseils", label: "Conseils", icon: BookOpen },
  { href: "/mentorat", label: "Mentorat", icon: Users },
  { href: "/parents", label: "Parents", icon: Users },
  { href: "/hors-ligne", label: "Hors-ligne", icon: HardDrive },
  { href: "/securite", label: "Sécurité", icon: ShieldCheck },
  { href: "/admin", label: "Admin", icon: LayoutGrid },
];

const tabs: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/metiers", label: "Métiers", icon: Briefcase },
  { href: "/test", label: "Test", icon: Compass },
  { href: "/parcours", label: "Parcours", icon: Route },
];

const secondaryRoots = secondary.map((item) => item.href);

function current(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function backTarget(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length >= 2) {
    if (parts[0] === "test" && parts[1] === "historique") return "/test";
    return `/${parts[0]}`;
  }
  if (parts.length === 1 && secondaryRoots.includes(`/${parts[0]}`)) return "/";
  return null;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { online } = useApp();
  const [more, setMore] = useState(false);
  const back = backTarget(pathname);
  const moreActive = secondaryRoots.some((href) => current(pathname, href));

  return (
    <div className="phone-stage">
      <div className="phone-shell">
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <header className="mobile-top">
          {back && (
            <Link className="top-back" href={back} aria-label="Retour">
              <ArrowLeft size={20} strokeWidth={SW} aria-hidden="true" />
            </Link>
          )}
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">M</span>
            MaVoie
          </Link>
          <span className={`net-status ${online ? "is-online" : "is-offline"}`} title={online ? "En ligne" : "Hors ligne"}>
            {online ? <Wifi size={16} strokeWidth={SW} aria-hidden="true" /> : <WifiOff size={16} strokeWidth={SW} aria-hidden="true" />}
            <span>{online ? "En ligne" : "Hors ligne"}</span>
          </span>
        </header>
        <main id="contenu">{children}</main>
        <nav className="bottom-nav" aria-label="Navigation principale">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Link key={tab.href} href={tab.href} aria-current={current(pathname, tab.href) ? "page" : undefined}>
                <Icon size={21} strokeWidth={SW} aria-hidden="true" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
          <button type="button" className={more ? "active" : undefined} onClick={() => setMore(true)} aria-expanded={more} aria-current={moreActive && !more ? "page" : undefined}>
            <LayoutGrid size={21} strokeWidth={SW} aria-hidden="true" />
            <span>Plus</span>
          </button>
        </nav>
        {more && (
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Autres rubriques" onClick={() => setMore(false)}>
            <div className="sheet-panel" onClick={(event) => event.stopPropagation()}>
              <div className="sheet-head">
                <strong>Autres rubriques</strong>
                <button className="icon-btn" type="button" onClick={() => setMore(false)} aria-label="Fermer" title="Fermer">
                  <X size={18} strokeWidth={SW} aria-hidden="true" />
                </button>
              </div>
              {secondary.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className="sheet-link" onClick={() => setMore(false)} aria-current={current(pathname, item.href) ? "page" : undefined}>
                    <span className="icon-tile icon-tile-sm"><Icon size={18} strokeWidth={SW} aria-hidden="true" /></span>
                    <span className="sheet-label">{item.label}</span>
                    <ChevronRight size={18} strokeWidth={SW} aria-hidden="true" className="sheet-chevron" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
