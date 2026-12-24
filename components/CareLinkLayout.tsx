"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { saveLocale, useLocale } from "@/lib/useLocale";
import { translations, type Locale } from "@/lib/translations";

function LanguageSwitcher({
  locale,
  label,
  onChange,
}: {
  locale: Locale;
  label: string;
  onChange: (locale: Locale) => void;
}) {
  return (
    <div className="language-switcher" role="group" aria-label={label}>
      {(["fr", "ar"] as const).map((option) => (
        <button
          aria-pressed={locale === option}
          className="language-option"
          key={option}
          onClick={() => onChange(option)}
          type="button"
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Header({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const t = translations[locale];
  const pathname = usePathname();
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/academy", label: t.nav.academy },
    { href: "/homecare", label: t.nav.homecare },
    { href: "/about", label: t.nav.about },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  function changeLocale(nextLocale: Locale) {
    saveLocale(nextLocale);
    closeMenu();
  }

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    navigationRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner page-container">
        <Link
          aria-label={`${t.brand} — ${t.nav.home}`}
          className="brand"
          href="/"
          onClick={closeMenu}
        >
          <span aria-hidden="true" className="brand-mark">
            <svg fill="none" viewBox="0 0 40 40">
              <rect
                height="38"
                rx="13"
                stroke="currentColor"
                strokeWidth="1.5"
                width="38"
                x="1"
                y="1"
              />
              <path
                d="M20 11v18M11 20h18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-copy">
            <span className="brand-name">{t.brand}</span>
            <span className="brand-tagline">{t.brandTagline}</span>
          </span>
        </Link>

        <nav
          ref={navigationRef}
          aria-label={t.nav.navigation}
          className={`primary-nav${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {links.map((link) => (
            <Link
              aria-current={pathname === link.href ? "page" : undefined}
              className={pathname === link.href ? "is-active" : undefined}
              href={link.href}
              key={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <div className="mobile-nav-actions">
            <Link
              aria-current={pathname === "/login" ? "page" : undefined}
              className={pathname === "/login" ? "is-active" : undefined}
              href="/login"
              onClick={closeMenu}
            >
              {t.nav.login}
            </Link>
            <ButtonLink
              aria-current={pathname === "/register" ? "page" : undefined}
              href="/register"
              onClick={closeMenu}
            >
              {t.nav.signup}
            </ButtonLink>
          </div>
          <div className="mobile-language">
            <LanguageSwitcher
              label={t.nav.language}
              locale={locale}
              onChange={changeLocale}
            />
          </div>
        </nav>

        <div className="header-actions">
          <LanguageSwitcher
            label={t.nav.language}
            locale={locale}
            onChange={changeLocale}
          />
          <Link
            aria-current={pathname === "/login" ? "page" : undefined}
            className={`login-link${pathname === "/login" ? " is-active" : ""}`}
            href="/login"
          >
            {t.nav.login}
          </Link>
          <ButtonLink
            aria-current={pathname === "/register" ? "page" : undefined}
            className="header-signup"
            href="/register"
          >
            {t.nav.signup}
          </ButtonLink>
          <button
            ref={menuButtonRef}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-controls="primary-navigation"
            className="menu-toggle"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <Icon className="menu-icon" name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ locale }: { locale: Locale }) {
  const t = translations[locale];
  const footer = t.footer;

  return (
    <footer className="site-footer">
      <div className="footer-main page-container">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/">
            <span aria-hidden="true" className="brand-mark">
              <svg fill="none" viewBox="0 0 40 40">
                <rect
                  height="38"
                  rx="13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  width="38"
                  x="1"
                  y="1"
                />
                <path
                  d="M20 11v18M11 20h18"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
                <circle cx="20" cy="20" r="2" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-copy">
              <span className="brand-name">{t.brand}</span>
              <span className="brand-tagline">{t.brandTagline}</span>
            </span>
          </Link>
          <p>{footer.description}</p>
        </div>
        <div className="footer-column">
          <h3>{footer.explore}</h3>
          <Link href="/">{t.nav.home}</Link>
          <Link href="/academy">{t.nav.academy}</Link>
          <Link href="/homecare">{t.nav.homecare}</Link>
          <Link href="/about">{t.nav.about}</Link>
        </div>
        <div className="footer-column">
          <h3>{footer.platform}</h3>
          <Link href="/login">{t.nav.login}</Link>
          <Link href="/register">{t.nav.signup}</Link>
        </div>
        <div className="footer-column footer-contact">
          <h3>{footer.contact}</h3>
          <p><Link href="/contact">{footer.contactPlaceholder}</Link></p>
          <p>
            {footer.privacy} <Link href="/privacy">{footer.privacyPlaceholder}</Link>
          </p>
          <p>
            {footer.terms} <Link href="/terms">{footer.termsPlaceholder}</Link>
          </p>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <p>{footer.copyright}</p>
        <Link href="#main-content">
          {footer.backToTop}
          <Icon name="arrow" />
        </Link>
      </div>
    </footer>
  );
}

export default function CareLinkLayout({ children }: { children: ReactNode }) {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return (
    <div className="site-shell" dir={locale === "ar" ? "rtl" : "ltr"}>
      <a className="skip-link" href="#main-content">
        {locale === "ar" ? "انتقل إلى المحتوى" : "Aller au contenu"}
      </a>
      <Header locale={locale} />
      <aside className="safety-notice" role="note">
        <p className="page-container">{translations[locale].safetyNotice}</p>
      </aside>
      <div id="main-content">{children}</div>
      <Footer locale={locale} />
    </div>
  );
}
