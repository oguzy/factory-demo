export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

export function resolveTheme(choice: string | null | undefined, systemPrefersDark: boolean): Theme {
  if (choice === "light" || choice === "dark") return choice;
  return systemPrefersDark ? "dark" : "light";
}

export function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked. The choice then lasts until the next page load.
  }
}

// Runs in <head> before the first paint, so a stored choice never flashes the system theme.
// Without a valid choice it does nothing, and the CSS follows the system preference.
export const themeInitScript = `try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
