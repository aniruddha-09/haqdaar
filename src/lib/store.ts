"use client";

import { useSyncExternalStore } from "react";
import type { Profile } from "./profile";

/** Answers and ticked papers live only in this browser. Nothing is sent anywhere. */
type Saved = { profile: Profile; papers: string[] };

const KEY = "haqdaar";
const EMPTY: Saved = { profile: {}, papers: [] };
const listeners = new Set<() => void>();
let current: Saved | null = null;

function read(): Saved {
  if (current) return current;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    current = raw && typeof raw.profile === "object" && raw.profile && Array.isArray(raw.papers) ? raw : EMPTY;
  } catch {
    current = EMPTY;
  }
  return current as Saved;
}

function write(next: Saved) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private windows can refuse storage. The page still works until it is closed.
  }
  listeners.forEach((tell) => tell());
}

function subscribe(tell: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    current = null;
    tell();
  };
  listeners.add(tell);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(tell);
    window.removeEventListener("storage", onStorage);
  };
}

export const useSaved = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function setAnswers(change: Partial<Profile>) {
  const saved = read();
  const profile = { ...saved.profile, ...change };
  for (const key of Object.keys(profile) as (keyof Profile)[]) if (profile[key] === undefined) delete profile[key];
  if (profile.work !== "student") delete profile.level;
  if (profile.gender === "man") {
    delete profile.baby;
    delete profile.widow;
    delete profile.lpg;
  }
  write({ ...saved, profile });
}

export const replaceAnswers = (profile: Profile) => write({ ...read(), profile });

export function togglePaper(paper: string) {
  const saved = read();
  const papers = saved.papers.includes(paper) ? saved.papers.filter((p) => p !== paper) : [...saved.papers, paper];
  write({ ...saved, papers });
}

export const clearAll = () => write(EMPTY);
