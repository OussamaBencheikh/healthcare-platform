"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/lib/translations";

const localeStorageKey = "carelink-locale";
const localeListeners = new Set<() => void>();

export function resolveLocale(value: string | null): Locale {
  return value === "ar" ? "ar" : "fr";
}

function subscribeToLocale(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === localeStorageKey || event.key === null) {
      listener();
    }
  };

  localeListeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    localeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    return resolveLocale(window.localStorage.getItem(localeStorageKey));
  } catch {
    return "fr";
  }
}

function getServerLocaleSnapshot(): Locale {
  return "fr";
}

export function useLocale() {
  return useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );
}

export function saveLocale(locale: Locale) {
  try {
    window.localStorage.setItem(localeStorageKey, locale);
  } catch {
    // The in-memory listener still updates the current session.
  }
  localeListeners.forEach((listener) => listener());
}
