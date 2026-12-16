import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitch, { type SiteLocale } from "./LanguageSwitch";
import styles from "./Hero.module.css";

type HeaderProps = {
  locale: SiteLocale;
  path: "/" | "/projects/healthcare";
  brandLabel: string;
  navLabel: string;
  nav: readonly { href: string; label: string }[];
  githubLabel: string;
  githubUrl: string;
};

export function PortfolioHeader({ locale, path, brandLabel, navLabel, nav, githubLabel, githubUrl }: HeaderProps) {
  const home = path === "/" ? "#top" : `/?lang=${locale}#top`;
  return (
    <header lang={locale} className={`lab-header ${styles.header}`}>
      <div className="lab-header-inner">
        <Link className="lab-brand" href={home} aria-label={brandLabel}>
          <svg className={styles.logo} viewBox="0 0 48 40" aria-hidden="true">
            <path d="M11 3h28M1 10h46M13 10v22M43 17H21v16l10 5 12-7v-7H29" fill="none" stroke="currentColor" strokeWidth="4" />
          </svg>
          <span className="lab-brand-copy">
            <strong>Thịnh Giáp</strong>
          </span>
        </Link>
        <nav className="lab-nav" aria-label={navLabel}>
          {nav.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="lab-header-actions">
          <ThemeToggle locale={locale} />
          <LanguageSwitch locale={locale} path={path} />
          <a className={styles.github} aria-label={githubLabel} title={githubLabel} href={githubUrl} target="_blank" rel="noopener noreferrer">
            <BrandIcon name="GitHub" />
          </a>
        </div>
      </div>
    </header>
  );
}

export function BrandIcon({ name }: { name: string }) {
  return (
    <svg width="24" height="24" fill="currentColor" aria-hidden="true">
      <use href={`${process.env.NEXT_PUBLIC_BASE_PATH}/brands.svg#${name.toLowerCase()}`} />
    </svg>
  );
}
