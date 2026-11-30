import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { languages, localize } from "./data";
import type { Language } from "./data";
import { copy } from "./content";
import { readStoredList } from "./travel";

type UserPreferences = {
  language: Language;
  changeLanguage: (value: Language) => void;
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  t: (key: keyof typeof copy) => string;
};
const Preferences = createContext<UserPreferences | null>(null);
const favoritesKey = "wayfarer:favorites";
const languageKey = "wayfarer:language";

function getLanguage(): Language {
  try {
    const value = localStorage.getItem(languageKey);
    if (value && Object.hasOwn(languages, value)) return value as Language;
  } catch {
    // English remains available when browser storage is disabled.
  }
  return "en";
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, changeLanguage] = useState(getLanguage);
  const [favorites, setFavorites] = useState(() => {
    try {
      return readStoredList(favoritesKey, localStorage);
    } catch {
      return [];
    }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // Language changes still work for the current visit.
    }
  }, [language]);
  useEffect(() => {
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    } catch {
      // Favorites remain usable in memory for the current visit.
    }
  }, [favorites]);

  const toggleFavorite = (slug: string) =>
    setFavorites((saved) =>
      saved.includes(slug)
        ? saved.filter((item) => item !== slug)
        : [...saved, slug],
    );
  return (
    <Preferences.Provider
      value={{
        language,
        changeLanguage,
        favorites,
        toggleFavorite,
        t: (key) => localize(copy[key], language),
      }}
    >
      {children}
    </Preferences.Provider>
  );
}

export function usePreferences() {
  const state = useContext(Preferences);
  if (!state) throw new Error("PreferencesProvider is missing.");
  return state;
}

const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

const readLocation = () => window.location.pathname + window.location.search;

export function useLocation() {
  return useSyncExternalStore(subscribe, readLocation);
}

export function navigate(path: string, { replace = false } = {}) {
  if (path === readLocation() && !window.location.hash) return;
  if (replace) window.history.replaceState(null, "", path);
  else window.history.pushState(null, "", path);
  listeners.forEach((listener) => listener());
}

export function Link({
  href,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      props.target ||
      !href.startsWith("/") ||
      href.startsWith("//")
    )
      return;
    event.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={open} {...props} />;
}
