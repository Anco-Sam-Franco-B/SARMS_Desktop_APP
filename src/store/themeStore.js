
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: "system",

      setTheme: (theme) => {
        if (!["light", "dark", "system"].includes(theme)) {
          return;
        }

        set({ theme });
      },

      toggleTheme: () => {
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark",
        }));
      },
    }),
    {
      name: "app-theme-storage",
    }
  )
);
