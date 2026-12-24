"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const secondary = [
  { href: "/formations", label: "Formations" },
  { href: "/conseils", label: "Conseils" },
  { href: "/mentorat", label: "Mentorat" },
  { href: "/parents", label: "Parents" },
  { href: "/hors-ligne", label: "Hors-ligne" },
  { href: "/securite", label: "Sécurité" },
  { href: "/admin", label: "Admin" },
];

function current(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [more, setMore] = useState(false);

  return (
    <div className="phone-stage">
      <div className="phone-shell">
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <header className="mobile-top">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">M</span>
            MaVoie
          </Link>
        </header>
        <main id="contenu">{children}</main>
        <nav className="bottom-nav" aria-label="Navigation principale">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Accueil</Link>
          <Link href="/metiers" aria-current={current(pathname, "/metiers") ? "page" : undefined}>Métiers</Link>
          <Link href="/test" aria-current={current(pathname, "/test") ? "page" : undefined}>Test</Link>
          <Link href="/parcours" aria-current={current(pathname, "/parcours") ? "page" : undefined}>Parcours</Link>
          <button type="button" className={more ? "active" : undefined} onClick={() => setMore(true)} aria-expanded={more}>
            Plus
          </button>
        </nav>
        {more && (
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Autres rubriques" onClick={() => setMore(false)}>
            <div className="sheet-panel" onClick={(event) => event.stopPropagation()}>
              <strong>Autres rubriques</strong>
              {secondary.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMore(false)}>{item.label}</Link>
              ))}
              <button className="btn-secondary" type="button" onClick={() => setMore(false)}>Fermer</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
