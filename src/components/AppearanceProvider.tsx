"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useTheme } from "next-themes";
import { DEFAULT_APPEARANCE, isAppearance, portalPath, type AppearanceMode } from "./appearance";

const STORAGE_KEY = "portfolio-appearance";
const AppearanceContext = createContext({
  appearance: DEFAULT_APPEARANCE as AppearanceMode,
  selectAppearance: (_value: string): void => { void _value; },
});

export function useAppearance() {
  return useContext(AppearanceContext);
}

export default function AppearanceProvider({ children }: { children: ReactNode }) {
  const { setTheme } = useTheme();
  const [appearance, setAppearance] = useState<AppearanceMode>(DEFAULT_APPEARANCE);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isAppearance(saved)) {
      // Keep the server rendering deterministic; restore the saved choice after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAppearance(saved);
    }
  }, []);

  useEffect(() => {
    if (appearance === "normal" || appearance === "oscuro") {
      delete document.documentElement.dataset.palette;
    } else {
      document.documentElement.dataset.palette = appearance;
    }
    setTheme(appearance === "normal" ? "light" : "dark");
    document.head.querySelector('link[rel="icon"]')?.setAttribute("href", portalPath(appearance));
  }, [appearance, setTheme]);

  function selectAppearance(value: string) {
    if (!isAppearance(value)) return;
    setAppearance(value);
    localStorage.setItem(STORAGE_KEY, value);
  }

  return <AppearanceContext.Provider value={{ appearance, selectAppearance }}>{children}</AppearanceContext.Provider>;
}
