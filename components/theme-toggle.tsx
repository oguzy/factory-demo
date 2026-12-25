"use client";

import { useSyncExternalStore } from "react";
import { resolveTheme, storeTheme, type Theme } from "@/lib/theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  const observer = new MutationObserver(onChange);
  media.addEventListener("change", onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

function currentTheme(): Theme {
  return resolveTheme(document.documentElement.dataset.theme, window.matchMedia(DARK_QUERY).matches);
}

export function ThemeToggle() {
  // The server cannot know the theme, so the label stays neutral until hydration.
  const theme = useSyncExternalStore<Theme | null>(subscribe, currentTheme, () => null);
  const label = theme ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Switch theme";

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    storeTheme(next);
  }

  return (
    <button className="theme-toggle" type="button" aria-label={label} title={label} onClick={toggle}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  );
}
