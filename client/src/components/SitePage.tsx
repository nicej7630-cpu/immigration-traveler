import type { ReactNode } from "react";
import { SITE_BASE } from "@/lib/site";
import "@/pages/SitePages.css";

type Props = { title: string; intro?: string; current: "apply" | "contact" | "terms" | "privacy"; children: ReactNode };

// Shared header and footer for the Apply, Contact, Terms and Privacy pages.
export default function SitePage({ title, intro, current, children }: Props) {
  const links = [
    { id: "home", label: "Home", href: SITE_BASE },
    { id: "guide", label: "Guide", href: `${SITE_BASE}#guides` },
    { id: "nis", label: "NIS directory", href: `${SITE_BASE}nis` },
    { id: "apply", label: "Apply", href: `${SITE_BASE}apply` },
    { id: "contact", label: "Contact", href: `${SITE_BASE}contact` },
  ];
  return (
    <main className="sp-page">
      <header className="sp-header">
        <a className="sp-brand" href={SITE_BASE} aria-label="Immigration Traveler home">
          Immigration <span>Traveler</span>
        </a>
        <nav className="sp-nav" aria-label="Main navigation">
          {links.map((l) => (
            <a key={l.id} href={l.href} aria-current={l.id === current ? "page" : undefined}>{l.label}</a>
          ))}
        </nav>
      </header>
      <section className="sp-wrap">
        <h1>{title}</h1>
        {intro && <p className="sp-intro">{intro}</p>}
        {children}
      </section>
      <footer className="sp-footer">
        <span>© {new Date().getFullYear()} Immigration Traveler · An independent travel guide. Check requirements with official sources.</span>
        <span><a href={`${SITE_BASE}terms`}>Terms</a> · <a href={`${SITE_BASE}privacy`}>Privacy</a></span>
      </footer>
    </main>
  );
}
