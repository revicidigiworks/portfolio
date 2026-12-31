
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("portfolio-language") || "en";
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme);

    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
    document.documentElement.classList.toggle(
      "light",
      theme === "light"
    );
  }, [theme]);

  const toggleLanguage = () => {
    setLanguage((current) =>
      current === "en" ? "id" : "en"
    );
  };

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <PreferencesContext.Provider
      value={{
        language,
        theme,
        setLanguage,
        setTheme,
        toggleLanguage,
        toggleTheme,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);

  if (!context) {
    throw new Error(
      "usePreferences must be used within PreferencesProvider"
    );
  }

  return context;
}
