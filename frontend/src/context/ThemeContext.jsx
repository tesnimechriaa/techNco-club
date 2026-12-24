import { createContext, useContext, useEffect, useState } from "react";

// 1. Créer le contexte
const ThemeContext = createContext();

// Au démarrage : le thème sauvegardé, sinon celui de l'ordinateur
const themeDeDepart = () => {
  try {
    const sauve = localStorage.getItem("theme");
    if (sauve === "clair" || sauve === "sombre") return sauve;
  } catch {
    // localStorage indisponible : on continue
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair";
};

// 2. Le fournisseur : il garde le thème et le partage à toute l'application
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(themeDeDepart);

  // À chaque changement : on l'applique à la page et on le sauvegarde
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // pas grave si on ne peut pas sauvegarder
    }
  }, [theme]);

  const basculerTheme = () => {
    setTheme((t) => (t === "clair" ? "sombre" : "clair"));
  };

  return (
    <ThemeContext.Provider value={{ theme, basculerTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Un hook personnalisé pour lire le thème facilement
export function useTheme() {
  return useContext(ThemeContext);
}