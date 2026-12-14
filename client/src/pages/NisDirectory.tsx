import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpenText,
  Building2,
  FileText,
  Globe2,
  Mail,
  Search,
  ShieldCheck,
} from "lucide-react";
import { nisTopics } from "@/data/nisDirectory";
import "./NisDirectory.css";
import { SITE_BASE, STATIC_SITE } from "@/lib/site";

function ExternalIcon() {
  return <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />;
}

export default function NisDirectory() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(nisTopics[0].id);
  const filteredTopics = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return nisTopics;
    return nisTopics.filter((topic) =>
      [topic.title, topic.summary, topic.status, ...topic.structure]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalized),
    );
  }, [query]);
  const activeTopic = filteredTopics.find((topic) => topic.id === activeId) ?? filteredTopics[0];

  const updateQuery = (value: string) => {
    setQuery(value);
    const normalized = value.trim().toLocaleLowerCase();
    if (normalized) {
      const firstMatch = nisTopics.find((topic) =>
        [topic.title, topic.summary, topic.status, ...topic.structure]
          .join(" ")
          .toLocaleLowerCase()
          .includes(normalized),
      );
      if (firstMatch) setActiveId(firstMatch.id);
    }
  };

  return (
    <main className="nis-directory" id="top">
      <div className="nis-topline">
        <a className="nis-back-link" href={SITE_BASE} aria-label="Back to Immigration Traveler">
          <ArrowLeft size={16} aria-hidden="true" /> Immigration Traveler
        </a>
        {!STATIC_SITE && <a className="nis-account-link" href={`${SITE_BASE}login`}>Sign in</a>}
        <a className="nis-official-link" href="https://immigration.gov.ng/" target="_blank" rel="noreferrer">
          Official NIS website <ExternalIcon />
        </a>
      </div>

      <div className="nis-wrap">
        <header className="nis-hero">
          <div className="nis-hero-copy">
            <div className="nis-kicker"><span /> PUBLIC-SOURCE DIRECTORY · NIGERIA</div>
            <h1>Nigeria Immigration Service <em>directory</em></h1>
            <p>
              A focused guide to five NIS directorates, their public updates, and official resources. Confirm current instructions with NIS before acting.
            </p>
            <div className="nis-hero-tags">
              <span><Building2 size={14} aria-hidden="true" /> Five selected directorates</span>
              <span><ShieldCheck size={14} aria-hidden="true" /> Official links, clearly labelled</span>
            </div>
          </div>
          <aside className="nis-notice" aria-label="Independent directory notice">
            <span className="nis-notice-icon"><ShieldCheck size={18} aria-hidden="true" /></span>
            <strong>Independent information project</strong>
            <p>This site is not operated, endorsed, or maintained by the Nigeria Immigration Service.</p>
            <a href="https://immigration.gov.ng/nis-structure/" target="_blank" rel="noreferrer">Check NIS’s published structure <ExternalIcon /></a>
          </aside>
        </header>

        <section className="nis-scope-note" aria-label="Directory scope and accuracy note">
          <span>EDITORIAL NOTE</span>
          <p>
            This first directory covers five items selected from a longer proposed list. Department names and structure below are labelled from public NIS sources. Suggested job titles, personnel profiles, staff IDs, and reporting lines are not presented as official records.
          </p>
        </section>

        <section className="nis-browser" aria-label="Browse directory topics">
          <div className="nis-browser-head">
            <div>
              <div className="nis-kicker"><span /> EXPLORE THE DIRECTORY</div>
              <h2>Choose a directorate.</h2>
            </div>
            <label className="nis-search">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">Search directorates</span>
              <input
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                placeholder="Search topics"
                type="search"
              />
            </label>
          </div>

          <div className="nis-directory-layout">
            <nav className="nis-topic-list" aria-label="NIS directory topics">
              {filteredTopics.map((topic) => (
                <button
                  className={`nis-topic-button${activeTopic?.id === topic.id ? " is-active" : ""}`}
                  type="button"
                  key={topic.id}
                  onClick={() => setActiveId(topic.id)}
                  aria-current={activeTopic?.id === topic.id ? "page" : undefined}
                >
                  <span className="nis-topic-number">{topic.number}</span>
                  <span className="nis-topic-name">{topic.title}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              ))}
              {filteredTopics.length === 0 && (
                <p className="nis-empty-search">No matching directorate. Try another term.</p>
              )}
            </nav>

            {activeTopic ? (
              <article className="nis-detail" aria-live="polite">
                <div className="nis-detail-head">
                  <div>
                    <span className="nis-detail-number">DIRECTORATE {activeTopic.number}</span>
                    <h3>{activeTopic.title}</h3>
                    <span className="nis-status"><span aria-hidden="true" /> {activeTopic.status}</span>
                  </div>
                  <div className="nis-detail-symbol" aria-hidden="true"><Globe2 size={22} /></div>
                </div>
                <p className="nis-summary">{activeTopic.summary}</p>

                <section className="nis-content-block" aria-labelledby="nis-structure-heading">
                  <div className="nis-block-heading">
                    <span className="nis-block-icon"><Building2 size={16} aria-hidden="true" /></span>
                    <div><span>ORGANISATION</span><h4 id="nis-structure-heading">Published structure</h4></div>
                  </div>
                  <ul className="nis-structure-list">
                    {activeTopic.structure.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="nis-caveat">{activeTopic.structureNote}</p>
                  <a className="nis-inline-source" href="https://immigration.gov.ng/nis-structure/" target="_blank" rel="noreferrer">Read the NIS structure page <ExternalIcon /></a>
                </section>

                <section className="nis-content-block" aria-labelledby="nis-updates-heading">
                  <div className="nis-block-heading">
                    <span className="nis-block-icon"><Mail size={16} aria-hidden="true" /></span>
                    <div><span>NEWSLETTER & UPDATES</span><h4 id="nis-updates-heading">Public updates</h4></div>
                  </div>
                  <p className="nis-section-intro">{activeTopic.newsletterNote}</p>
                  <div className="nis-update-list">
                    {activeTopic.updates.map((update) => (
                      <a className="nis-update-card" href={update.href} target="_blank" rel="noreferrer" key={update.title}>
                        <span className="nis-update-date">{update.date}</span>
                        <strong>{update.title}</strong>
                        <span className="nis-update-detail">{update.detail}</span>
                        <span className="nis-card-action">Read NIS update <ExternalIcon /></span>
                      </a>
                    ))}
                  </div>
                  <p className="nis-small-note">This area links to public NIS items; it is not a subscription newsletter and does not imply Directorate endorsement.</p>
                </section>

                <section className="nis-content-block" aria-labelledby="nis-documents-heading">
                  <div className="nis-block-heading">
                    <span className="nis-block-icon"><BookOpenText size={16} aria-hidden="true" /></span>
                    <div><span>DOCUMENTS & RESOURCES</span><h4 id="nis-documents-heading">Official resources</h4></div>
                  </div>
                  <p className="nis-section-intro">Open each resource at its official NIS destination. Some linked documents are Service-wide, not Directorate-specific.</p>
                  <div className="nis-resource-list">
                    {activeTopic.resources.map((resource) => (
                      <a className="nis-resource" href={resource.href} target="_blank" rel="noreferrer" key={`${resource.label}-${resource.href}`}>
                        <span className={`nis-resource-icon is-${resource.kind}`}><FileText size={16} aria-hidden="true" /></span>
                        <span className="nis-resource-copy"><strong>{resource.label}</strong><small>{resource.detail}</small></span>
                        <ExternalIcon />
                      </a>
                    ))}
                  </div>
                </section>

                <section className="nis-content-block nis-source-block" aria-labelledby="nis-sources-heading">
                  <div className="nis-block-heading">
                    <span className="nis-block-icon"><ShieldCheck size={16} aria-hidden="true" /></span>
                    <div><span>VERIFICATION</span><h4 id="nis-sources-heading">Primary sources</h4></div>
                  </div>
                  <p className="nis-section-intro">The directory summarizes the linked material; the NIS pages are the authority for current information.</p>
                  <div className="nis-source-pills">
                    {activeTopic.sources.map((source) => (
                      <a href={source} target="_blank" rel="noreferrer" key={source} aria-label={`Open official source ${new URL(source).hostname}`}>
                        {new URL(source).hostname.replace("www.", "")} <ExternalIcon />
                      </a>
                    ))}
                  </div>
                </section>
              </article>
            ) : null}
          </div>
        </section>

        <footer className="nis-footer">
          <a className="nis-back-link" href={SITE_BASE}><ArrowLeft size={15} aria-hidden="true" /> Back to Immigration Traveler</a>
          <span>Independent directory · Verify current information with NIS</span>
          <a href="https://immigration.gov.ng/" target="_blank" rel="noreferrer">Nigeria Immigration Service <ExternalIcon /></a>
        </footer>
      </div>
    </main>
  );
}
