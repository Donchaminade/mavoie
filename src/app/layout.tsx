import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Suspense } from "react";
import { AppProvider } from "@/components/AppProvider";
import { AppShell } from "@/components/AppShell";
import { InstallGate } from "@/components/InstallGate";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MaVoie — découvrir ses talents et sa voie",
  description:
    "Application d’orientation pour les jeunes filles : test adaptatif, métiers, formations, bourses, marraines et feuille de route.",
  applicationName: "MaVoie",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "MaVoie",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icons/favicon-32.png",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#9D174D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__mavoieInstallPrompt=e;window.dispatchEvent(new Event('mavoie:installprompt'));});window.addEventListener('appinstalled',function(){window.__mavoieInstallPrompt=null;});})();",
          }}
        />
      </head>
      <body>
        <ServiceWorkerRegister />
        <AppProvider>
          <Suspense fallback={<div className="gate"><p>Ouverture de MaVoie…</p></div>}>
            <InstallGate>
              <AppShell>{children}</AppShell>
            </InstallGate>
          </Suspense>
        </AppProvider>
      </body>
    </html>
  );
}
