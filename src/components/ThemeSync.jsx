
import { useEffect } from "react";
import { useThemeStore } from "../store/themeStore";

export default function ThemeSync() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const applyTheme = () => {
      const resolvedTheme =
        theme === "system"
          ? mediaQuery.matches
            ? "dark"
            : "light"
          : theme;

      document.documentElement.classList.toggle(
        "dark",
        resolvedTheme === "dark"
      );

      document.documentElement.style.colorScheme = resolvedTheme;
    };

    applyTheme();

    if (theme === "system") {
      mediaQuery.addEventListener("change", applyTheme);

      return () => {
        mediaQuery.removeEventListener("change", applyTheme);
      };
    }
  }, [theme]);

  return null;
}
