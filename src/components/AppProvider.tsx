"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { localCatalog, readEdits, writeEdits, type CatalogEdit } from "@/lib/catalog-local";
import { seedCatalog } from "@/lib/seed";
import { readStore, writeStore } from "@/lib/storage";
import type { Catalog, CatalogKind, Goal, QuizResult } from "@/lib/types";

type Favorite = { kind: "career" | "formation"; itemId: string };

export type MentorMessage = {
  id: string;
  mentorId: string;
  author: "user" | "system";
  body: string;
  createdAt: string;
};

type AppState = {
  catalog: Catalog;
  favorites: Favorite[];
  goals: Goal[];
  reminders: string[];
  history: QuizResult[];
  charter: boolean;
  online: boolean;
  packs: string[];
  messages: MentorMessage[];
  refreshCatalog: () => void;
  toggleFavorite: (kind: Favorite["kind"], itemId: string) => void;
  saveGoal: (title: string) => void;
  toggleGoal: (id: string) => void;
  deleteGoal: (id: string) => void;
  toggleReminder: (eventId: string) => void;
  saveResult: (result: QuizResult) => void;
  acceptCharter: () => void;
  savePack: (packId: string) => void;
  sendMentorMessage: (mentorId: string, body: string) => void;
  reportMentor: (mentorId: string) => void;
  saveCatalogEdit: (edit: CatalogEdit) => void;
  deleteCatalogItem: (kind: CatalogKind, id: string) => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [catalog, setCatalog] = useState<Catalog>(seedCatalog);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [reminders, setReminders] = useState<string[]>([]);
  const [history, setHistory] = useState<QuizResult[]>([]);
  const [charter, setCharter] = useState(false);
  const [online, setOnline] = useState(true);
  const [packs, setPacks] = useState<string[]>([]);
  const [messages, setMessages] = useState<MentorMessage[]>([]);
  const [ready, setReady] = useState(false);

  const refreshCatalog = () => setCatalog(localCatalog());

  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    setCatalog(localCatalog());
    setFavorites(readStore("favorites", []));
    setGoals(readStore("goals", []));
    setReminders(readStore("reminders", []));
    setHistory(readStore("history", []));
    setCharter(readStore("charter", false));
    setPacks(readStore("packs", []));
    setMessages(readStore("messages", []));
    setReady(true);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  const value = useMemo<AppState>(
    () => ({
      catalog,
      favorites,
      goals,
      reminders,
      history,
      charter,
      online,
      packs,
      messages,
      refreshCatalog,
      toggleFavorite: (kind, itemId) => {
        const exists = favorites.some((item) => item.kind === kind && item.itemId === itemId);
        const next = exists
          ? favorites.filter((item) => !(item.kind === kind && item.itemId === itemId))
          : [...favorites, { kind, itemId }];
        setFavorites(next);
        writeStore("favorites", next);
      },
      saveGoal: (title) => {
        const goal: Goal = { id: crypto.randomUUID(), title, done: false, createdAt: new Date().toISOString() };
        const next = [...goals, goal];
        setGoals(next);
        writeStore("goals", next);
      },
      toggleGoal: (id) => {
        const next = goals.map((goal) => (goal.id === id ? { ...goal, done: !goal.done } : goal));
        setGoals(next);
        writeStore("goals", next);
      },
      deleteGoal: (id) => {
        const next = goals.filter((goal) => goal.id !== id);
        setGoals(next);
        writeStore("goals", next);
      },
      toggleReminder: (eventId) => {
        const next = reminders.includes(eventId) ? reminders.filter((id) => id !== eventId) : [...reminders, eventId];
        setReminders(next);
        writeStore("reminders", next);
      },
      saveResult: (result) => {
        const next = [result, ...history.filter((item) => item.id !== result.id)];
        setHistory(next);
        writeStore("history", next);
      },
      acceptCharter: () => {
        setCharter(true);
        writeStore("charter", true);
      },
      savePack: (packId) => {
        const next = packs.includes(packId) ? packs : [...packs, packId];
        setPacks(next);
        writeStore("packs", next);
      },
      sendMentorMessage: (mentorId, body) => {
        const now = new Date().toISOString();
        const next = [
          ...messages,
          { id: crypto.randomUUID(), mentorId, author: "user" as const, body, createdAt: now },
          {
            id: crypto.randomUUID(),
            mentorId,
            author: "system" as const,
            body: "Ta question a été reçue. L’échange est modéré. N’ajoute pas d’informations personnelles sensibles.",
            createdAt: now,
          },
        ];
        setMessages(next);
        writeStore("messages", next);
      },
      reportMentor: (mentorId) => {
        const reports = readStore<{ mentorId: string; createdAt: string }[]>("reports", []);
        writeStore("reports", [...reports, { mentorId, createdAt: new Date().toISOString() }]);
      },
      saveCatalogEdit: (edit) => {
        const next = [...readEdits().filter((item) => !(item.kind === edit.kind && item.id === edit.id)), edit];
        writeEdits(next);
        setCatalog(localCatalog());
      },
      deleteCatalogItem: (kind, id) => {
        const next = [
          ...readEdits().filter((item) => !(item.kind === kind && item.id === id)),
          { kind, id, title: "", summary: "", deleted: true },
        ];
        writeEdits(next);
        setCatalog(localCatalog());
      },
    }),
    [catalog, favorites, goals, reminders, history, charter, online, packs, messages],
  );

  if (!ready) return <div className="gate"><p>Ouverture de MaVoie…</p></div>;
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("AppProvider manquant");
  return value;
}
