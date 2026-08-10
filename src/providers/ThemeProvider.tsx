import { useEffect, type ReactNode } from "react";
import { useAppSelector } from "@/store/hooks";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useAppSelector((state) => state.theme.theme);

  useEffect(() => {
    const root = document.documentElement;
    const resolved =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;

    root.classList.remove("dark", "light");
    root.classList.add(resolved);
  }, [theme]);

  return children;
}
