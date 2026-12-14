import { useState, type ReactNode } from "react";
import { ArrowUpRight, Compass, Menu, X } from "lucide-react";
import { SITE_BASE, STATIC_SITE } from "@/lib/site";
import "@/pages/Home.css";
import "@/pages/SitePages.css";

type Props = { title: string; intro?: string; current: "apply" | "contact" | "terms" | "privacy"; children: ReactNode };

// Same header, menu, colours and footer as the homepage, so every page looks like one site.
export default function SitePage({ title, intro, current, children }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const links: { id: string; label: string; href: string }[] = [
    { id: "guide", label: "Guides", href: `${SITE_BASE}#guides` },
    { id: "nis", label: "NIS directory", href: `${SITE_BASE}nis` },
    { id: "apply", label: "Apply", href: `${SITE_BASE}apply` },
    { id: "contact", label: "Contact", href: `${SITE_BASE}contact` },
  ];
  return (
    <div className="site-shell" id="top">
      <div className="announcement-bar">
        <span className="announcement-dot" aria-hidden="true" />
        <span>Independent Nigeria travel & immigration information</span>
      </div>

      <header className="site-header">
        <div className="site-container header-inner">
          <a className="brand" href={SITE_BASE} aria-label="Immigration Traveler home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true"><Compass size={20} strokeWidth={1.65} /></span>
            <span className="brand-wordmark"><strong>immigration</strong><span>traveler</span></span>
          </a>
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`primary-navigation${menuOpen ? " is-open" : ""}`} id="primary-navigation" aria-label="Main navigation">
            {links.map((l) => (
              <a key={l.id} href={l.href} onClick={closeMenu} aria-current={l.id === current ? "page" : undefined}>{l.label}</a>
            ))}
            {!STATIC_SITE && <a href={`${SITE_BASE}login`} onClick={closeMenu}>Sign in</a>}
            <a className="header-cta" href={SITE_BASE} onClick={closeMenu}>Back to guide <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <main className="sp-wrap">
        <h1 className="sp-title">{title}</h1>
        {intro && <p className="sp-intro">{intro}</p>}
        {children}
      </main>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <a className="brand footer-brand" href={SITE_BASE} aria-label="Immigration Traveler home">
            <span className="brand-mark" aria-hidden="true"><Compass size={19} strokeWidth={1.65} /></span>
            <span className="brand-wordmark"><strong>immigration</strong><span>traveler</span></span>
          </a>
          <p>Thoughtful planning for the road to Nigeria.</p>
          <div className="footer-links">
            <a href={`${SITE_BASE}#guides`}>Guides</a>
            <a href={`${SITE_BASE}nis`}>NIS directory</a>
            <a href={`${SITE_BASE}apply`}>Apply</a>
            <a href={`${SITE_BASE}contact`}>Contact</a>
            <a href={`${SITE_BASE}terms`}>Terms</a>
            <a href={`${SITE_BASE}privacy`}>Privacy</a>
          </div>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} Immigration Traveler</span>
          <span>An independent travel guide · Check requirements with official sources</span>
          <a href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}
