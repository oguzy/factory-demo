import { runInNewContext } from "node:vm";
import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveTheme, storeTheme, themeInitScript } from "./theme";

function fakeStorage(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
  };
}

const blockedStorage = {
  getItem: () => {
    throw new Error("storage is blocked");
  },
  setItem: () => {
    throw new Error("storage is blocked");
  },
};

// Runs the script the way a page load does and returns the theme it puts on <html>.
function themeAfterLoad(localStorage: Pick<Storage, "getItem">) {
  const documentElement = { dataset: {} as { theme?: string } };
  runInNewContext(themeInitScript, { document: { documentElement }, localStorage });
  return documentElement.dataset.theme;
}

describe("theme resolution", () => {
  it.each([null, undefined, "", "sepia"])("follows the system when the choice is %j", (choice) => {
    expect(resolveTheme(choice, true)).toBe("dark");
    expect(resolveTheme(choice, false)).toBe("light");
  });

  it("lets an explicit choice override the system", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
});

describe("theme persistence", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each(["light", "dark"] as const)("restores a stored %s choice on the next load", (theme) => {
    const storage = fakeStorage();
    vi.stubGlobal("localStorage", storage);
    storeTheme(theme);
    expect(themeAfterLoad(storage)).toBe(theme);
  });

  it("leaves the system in charge when no valid choice is stored", () => {
    expect(themeAfterLoad(fakeStorage())).toBeUndefined();
    expect(themeAfterLoad(fakeStorage({ theme: "sepia" }))).toBeUndefined();
  });

  it("does not throw when storage is blocked", () => {
    vi.stubGlobal("localStorage", blockedStorage);
    expect(() => storeTheme("dark")).not.toThrow();
    expect(themeAfterLoad(blockedStorage)).toBeUndefined();
  });
});
