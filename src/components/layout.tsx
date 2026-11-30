import { Choice } from "../features/Choice";
import { useEffect, useRef, useState } from "react";
import { Search, Code, Heart, Menu, UserRound, X } from "lucide-react";
import { languages } from "../data";
import type { Language } from "../data";
import { Link, useLocation, usePreferences } from "../state";
import { Brand } from "./shared";


const navigation = [
  ["/destinations", "destinations"],
  ["/experiences", "experiences"],
  ["/journal", "journal"],
  ["/about", "about"],
] as const;

export function Header() {
  const location = useLocation();
  const path = location.split("?")[0];
  const { language, changeLanguage, favorites, t } = usePreferences();
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setMenu(false);
  }, [location]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {t("skip")}
      </a>
      <div className="shell header-inner">
        <Brand />
        <nav className="main-nav" aria-label={t("menu")}>
          {navigation.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {t(label)}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <Link
            className="icon-button"
            href="/destinations"
            aria-label={t("search")}
          >
            <Search size={18} />
          </Link>
          <Link
            href="/favorites"
            className="icon-button header-heart"
            aria-label={t("favorites") + " (" + favorites.length + ")"}
            aria-current={path === "/favorites" ? "page" : undefined}
          >
            <Heart
              size={19}
              fill={favorites.length ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </Link>
          <Link className="icon-button header-account-button" href="/profile" aria-label={t("accountAccess")} aria-current={path === "/profile" ? "page" : undefined}>
            <UserRound size={18} aria-hidden="true" />
          </Link>
          <Link href="/planner" className="button button-primary nav-plan">
            {t("planLabel")}
          </Link>
          <div className="language-select">
            <Choice
              title={t("language")}
              value={language}
              options={Object.entries(languages).map(([value, text]) => ({
                value,
                text,
              }))}
              onChange={(value) => changeLanguage(value as Language)}
            />
          </div>
          <button
            type="button"
            className="icon-button mobile-toggle"
            aria-label={t(menu ? "close" : "menu")}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            ref={menuButton}
            onClick={() => {
              setMenu(!menu);
            }}
          >
            {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        className="mobile-nav"
        hidden={!menu}
        aria-label={t("menu")}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenu(false);
            menuButton.current?.focus();
          }
        }}
      >
        {navigation.map(([href, label]) => (
          <Link
            href={href}
            key={href}
            aria-current={
              path === href || path.startsWith(href + "/") ? "page" : undefined
            }
            onClick={() => setMenu(false)}
          >
            {t(label)}
          </Link>
        ))}
        <Link href="/favorites" onClick={() => setMenu(false)}>
          {t("favorites")} ({favorites.length})
        </Link>
        <Link href="/planner" onClick={() => setMenu(false)}>
          {t("trip")}
        </Link>
        <Link href="/profile" onClick={() => setMenu(false)}>
          {t("profile")}
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  const { language, changeLanguage, t } = usePreferences();
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p>{t("footerIntro")}</p>
          </div>
          <nav aria-label={t("menu")} className="footer-nav">
            <div><strong>{t("explore")}</strong><Link href="/destinations">{t("destinations")}</Link><Link href="/experiences">{t("experiences")}</Link><Link href="/routes">{t("routeIndex")}</Link></div>
            <div><strong>{t("planLabel")}</strong><Link href="/planner">{t("planLabel")}</Link><Link href="/favorites">{t("favorites")}</Link><Link href="/profile">{t("profile")}</Link></div>
            <div><strong>Wayfarer</strong><Link href="/journal">{t("journal")}</Link><Link href="/about">{t("about")}</Link><Link href="/reviews">{t("reviews")}</Link></div>
          </nav>
          <a
            href="https://github.com/YevheniiLi"
            rel="noopener noreferrer"
            target="_blank"
            className="button footer-github"
          >
            <Code size={19} aria-hidden="true" />
            GitHub
          </a>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Wayfarer</small>
          <div className="footer-links">
            <Link href="/privacy">{t("privacy")}</Link>
            <Link href="/terms">{t("terms")}</Link>
            <Link href="/contact">{t("contact")}</Link>
          </div>
          <div className="footer-languages" aria-label={t("language")}>
            {Object.entries(languages).map(([code, name]) => (
              <button
                type="button"
                lang={code}
                aria-label={name}
                aria-pressed={code === language}
                key={code}
                onClick={() => changeLanguage(code as Language)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
