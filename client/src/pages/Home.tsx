import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Compass,
  ExternalLink,
  FileCheck2,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import "./Home.css";
import { SITE_BASE, STATIC_SITE } from "@/lib/site";

type Guide = {
  title: string;
  eyebrow: string;
  description: string;
  questions: string[];
  icon: LucideIcon;
  tone: string;
};

const officialImmigration = "https://immigration.gov.ng/";
const officialEvisa = "https://evisa.immigration.gov.ng/";

const guides: Guide[] = [
  {
    title: "Visiting Nigeria",
    eyebrow: "SHORT STAYS & ARRIVALS",
    description:
      "Plan the research for a visit, from your travel purpose to the official entry information that applies to you.",
    questions: [
      "Which official entry or visa route applies to my passport and purpose?",
      "What documents and current application steps does the official source list?",
      "What should I confirm with my airline before departure?",
    ],
    icon: Globe2,
    tone: "mint",
  },
  {
    title: "Work & business",
    eyebrow: "EMPLOYMENT & BUSINESS",
    description:
      "Organize the questions to ask about working, business visits, and any authorizations relevant to your plans.",
    questions: [
      "What official route matches the activity I plan to carry out?",
      "Which requirements should I verify with Nigerian authorities and my host?",
      "What written confirmation should I keep before I travel?",
    ],
    icon: BriefcaseBusiness,
    tone: "gold",
  },
  {
    title: "Study in Nigeria",
    eyebrow: "EDUCATION & PLANNING",
    description:
      "Keep school, travel, and immigration research together while confirming requirements with official sources.",
    questions: [
      "What information should I confirm with my school?",
      "Which official application instructions apply to my situation?",
      "What dates and supporting documents should I plan around?",
    ],
    icon: GraduationCap,
    tone: "violet",
  },
  {
    title: "Moving or joining family",
    eyebrow: "LONGER-TERM PLANS",
    description:
      "Start with the reason for your move and check the official route for your personal circumstances.",
    questions: [
      "Which official route is relevant to my relationship or plans?",
      "What evidence and steps do the authorities currently require?",
      "Where can I get qualified legal help if my case is complex?",
    ],
    icon: HeartHandshake,
    tone: "blue",
  },
];

const checklist = [
  "Write down your travel purpose and expected dates.",
  "Check the current official immigration guidance for your passport and situation.",
  "Review health and entry guidance for your route and itinerary.",
  "Keep official links, appointment details, and confirmations together.",
];

const officialSources = [
  {
    label: "Nigeria Immigration Service",
    category: "IMMIGRATION & APPLICATIONS",
    description:
      "Use the official service site to find current immigration information and government application services.",
    href: officialImmigration,
    icon: ShieldCheck,
  },
  {
    label: "Nigeria e-Visa portal",
    category: "OFFICIAL ONLINE PORTAL",
    description:
      "Go directly to the official portal for its current application process and instructions.",
    href: officialEvisa,
    icon: FileCheck2,
  },
  {
    label: "Federal Ministry of Health FAQ",
    category: "PORT HEALTH INFORMATION",
    description:
      "Check the ministry's published Port Health and travel-health information.",
    href: "https://health.gov.ng/faqs/",
    icon: Sparkles,
  },
  {
    label: "CDC travel page: Nigeria",
    category: "TRAVEL HEALTH ADVICE",
    description:
      "Read destination-specific health advice and recommendations from the CDC.",
    href: "https://wwwnc.cdc.gov/travel/destinations/traveler/none/nigeria",
    icon: Globe2,
  },
];

function ExternalArrow() {
  return <ExternalLink aria-hidden="true" size={15} strokeWidth={1.8} />;
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGuide, setActiveGuide] = useState<Guide | null>(null);
  const [checkedItems, setCheckedItems] = useState<boolean[]>(
    checklist.map(() => false),
  );

  const completedCount = checkedItems.filter(Boolean).length;
  const progress = Math.round((completedCount / checklist.length) * 100);

  const closeMenu = () => setMobileMenuOpen(false);
  const toggleChecklistItem = (index: number) => {
    setCheckedItems((current) =>
      current.map((checked, itemIndex) =>
        itemIndex === index ? !checked : checked,
      ),
    );
  };

  return (
    <div className="site-shell" id="top">
      <div className="announcement-bar">
        <span className="announcement-dot" aria-hidden="true" />
        <span>Independent Nigeria travel & immigration information</span>
        <a href="#official-sources">
          Start with official sources <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>

      <header className="site-header">
        <div className="site-container header-inner">
          <a className="brand" href="#top" aria-label="Immigration Traveler home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <Compass size={20} strokeWidth={1.65} />
            </span>
            <span className="brand-wordmark">
              <strong>immigration</strong>
              <span>traveler</span>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav
            className={`primary-navigation${mobileMenuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <a href="#guides" onClick={closeMenu}>Nigeria guides</a>
            <a href={`${SITE_BASE}nis`} onClick={closeMenu}>NIS directory</a>
            <a href={`${SITE_BASE}apply`} onClick={closeMenu}>Apply</a>
            <a href={`${SITE_BASE}contact`} onClick={closeMenu}>Contact</a>
            <a href="#visa-residency" onClick={closeMenu}>Visa &amp; residency</a>
            <a href="#plan" onClick={closeMenu}>Plan your trip</a>
            <a href="#official-sources" onClick={closeMenu}>Official sources</a>
            <a href="#about" onClick={closeMenu}>About</a>
            {!STATIC_SITE && <a href={`${SITE_BASE}login`} onClick={closeMenu}>Sign in</a>}
            <a className="header-cta" href="#plan" onClick={closeMenu}>
              Start planning <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-art" aria-hidden="true">
            <img
              src="/manus-storage/public/async-images/T0nLQgT63ay0GIzHDojxZa/image-1.webp"
              alt=""
              fetchPriority="high"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
          <div className="hero-noise" aria-hidden="true" />
          <div className="site-container hero-content">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow">
                <span className="eyebrow-line" />
                NIGERIA · TRAVEL & IMMIGRATION GUIDE
              </div>
              <h1 id="hero-title">
                Your next move to <span>Nigeria</span>, made clearer.
              </h1>
              <p className="hero-description">
                Explore practical guides, organize your research, and find the
                official sources to confirm what applies to your plans.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#guides">
                  Explore Nigeria guides <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href="#plan">
                  Start a checklist <ArrowDownRight size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-assurance">
                <ShieldCheck size={17} aria-hidden="true" />
                <span>Independent guide. Official links. No promises or shortcuts.</span>
              </div>
            </div>
            <div className="hero-side-note" aria-hidden="true">
              <span className="hero-side-number">01</span>
              <span className="hero-side-rule" />
              <span>Plan with<br />confidence</span>
            </div>
          </div>
          <div className="hero-bottom site-container" aria-hidden="true">
            <span>START WITH YOUR REASON FOR TRAVEL</span>
            <span className="hero-bottom-scroll">SCROLL TO EXPLORE <ArrowDownRight size={15} /></span>
          </div>
        </section>

        <section className="source-ribbon" aria-label="Official information links">
          <div className="site-container source-ribbon-inner">
            <p>For current requirements, go to the source</p>
            <a href={officialImmigration} target="_blank" rel="noreferrer">
              Nigeria Immigration Service <ExternalArrow />
            </a>
            <a href={officialEvisa} target="_blank" rel="noreferrer">
              Official e-Visa portal <ExternalArrow />
            </a>
          </div>
        </section>

        <section className="section guides-section" id="guides" aria-labelledby="guides-title">
          <div className="site-container">
            <div className="section-heading guides-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> FIND YOUR STARTING POINT</div>
                <h2 id="guides-title">Begin with the reason<br className="desktop-break" /> you’re going.</h2>
              </div>
              <p>
                Every journey is different. Choose a topic to see the questions
                worth researching and the official place to verify details.
              </p>
            </div>

            <div className="guide-grid">
              {guides.map((guide, index) => {
                const Icon = guide.icon;
                return (
                  <button
                    className={`guide-card guide-${guide.tone}`}
                    type="button"
                    key={guide.title}
                    onClick={() => setActiveGuide(guide)}
                    aria-haspopup="dialog"
                  >
                    <span className="guide-card-top">
                      <span className="guide-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                      <span className="guide-index">0{index + 1}</span>
                    </span>
                    <span className="guide-eyebrow">{guide.eyebrow}</span>
                    <span className="guide-title">{guide.title}</span>
                    <span className="guide-description">{guide.description}</span>
                    <span className="guide-card-link">Open guide preview <ChevronRight size={16} aria-hidden="true" /></span>
                  </button>
                );
              })}
            </div>
            <p className="guide-footnote">
              These are planning topics, not a complete or official list of Nigerian visa categories.
            </p>
          </div>
        </section>

        <section className="section visa-section" id="visa-residency" aria-labelledby="visa-residency-title">
          <div className="site-container">
            <div className="section-heading visa-section-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> NIGERIA VISA &amp; RESIDENCE PLANNING</div>
                <h2 id="visa-residency-title">The right route starts<br className="desktop-break" /> with your purpose.</h2>
              </div>
              <p>
                Nationality, travel purpose, planned stay and your personal circumstances can change the route and evidence required. Use these NIS-linked examples to prepare questions—not to decide eligibility.
              </p>
            </div>

            <div className="visa-route-grid">
              <article className="visa-route visa-route-visitor">
                <div className="visa-route-head">
                  <span className="visa-route-icon"><Globe2 size={20} aria-hidden="true" /></span>
                  <span className="visa-route-index">01 · SHORT VISITS</span>
                </div>
                <h3>Tourism, visiting &amp; business</h3>
                <p>
                  NIS lists separate short-visit classes for activities such as tourism, visiting family and business. Check the class that matches your actual purpose, passport and intended stay; application channels and evidence can differ.
                </p>
                <div className="visa-route-detail">
                  <span className="visa-detail-label">NIS-listed planning documents for Tourism Visa F5A</span>
                  <ul className="visa-document-list">
                    <li>Passport with at least six months’ validity and a passport photograph.</li>
                    <li>Return-ticket evidence, plus a hotel booking or host address.</li>
                    <li>Proof of funds; the F5A page specifies a 180-day bank statement.</li>
                    <li>For applicants under 18 travelling with an adult, the page lists a birth certificate and parental consent documents.</li>
                  </ul>
                  <p className="visa-route-warning">
                    <strong>F5A is tourism-only.</strong> The NIS page describes single entry, a 30-day stay, 90-day validity from issue and no extension. It does not permit employment. These terms are for F5A; other visa classes can differ.
                  </p>
                </div>
                <div className="visa-route-links">
                  <a className="visa-source-link" href="https://immigration.gov.ng/info-center/tourism-visa-f5a/" target="_blank" rel="noreferrer">NIS Tourism Visa F5A <ExternalArrow /></a>
                  <a className="visa-source-link" href="https://immigration.gov.ng/nigerian-visa/" target="_blank" rel="noreferrer">NIS visa classes <ExternalArrow /></a>
                  <a className="visa-source-link" href="https://visa.immigration.gov.ng/" target="_blank" rel="noreferrer">Other official visa portal <ExternalArrow /></a>
                  <a className="visa-source-link" href={officialEvisa} target="_blank" rel="noreferrer">Official e-Visa portal <ExternalArrow /></a>
                </div>
              </article>

              <article className="visa-route visa-route-temporary">
                <div className="visa-route-head">
                  <span className="visa-route-icon"><BriefcaseBusiness size={20} aria-hidden="true" /></span>
                  <span className="visa-route-index">02 · TEMPORARY RESIDENCE</span>
                </div>
                <h3>Work or study</h3>
                <p>
                  A longer stay for employment or education follows a class-specific route. Employers and schools may need to provide sponsorship, institutional or immigration-responsibility documents.
                </p>
                <div className="visa-route-detail">
                  <span className="visa-detail-label">Examples from NIS class pages</span>
                  <p>
                    <strong>Employment (R2A):</strong> NIS lists a confirmed contract with an employer holding approved expatriate quota. Its document list includes a passport valid for at least six months, contract, employee acceptance letter, employer application accepting Immigration Responsibility, quota approval, qualifications or skills evidence and CV; senior managers may also need a board resolution.
                  </p>
                  <p>
                    <strong>Student (R7A):</strong> NIS lists a passport valid for at least six months and photo, admission from an accredited Nigerian institution, proof of required minimum tuition payment, the institution’s acceptance of Immigration Responsibility, and evidence of funds or sponsorship (the page refers to a six-month statement). The page says employment requires approval; do not assume study permission includes work permission.
                  </p>
                  <p className="visa-route-warning">
                    These are examples for R2A and R7A, not universal lists. Ask the sponsoring employer or school and confirm the exact class instructions with NIS.
                  </p>
                </div>
                <div className="visa-route-links">
                  <a className="visa-source-link" href="https://immigration.gov.ng/info-center/employment-visa-expatriate-r2a/" target="_blank" rel="noreferrer">NIS employment visa R2A <ExternalArrow /></a>
                  <a className="visa-source-link" href="https://immigration.gov.ng/info-center/student-visa-r7a/" target="_blank" rel="noreferrer">NIS student visa R7A <ExternalArrow /></a>
                  <a className="visa-source-link" href="https://visa.immigration.gov.ng/" target="_blank" rel="noreferrer">Official visa application portal <ExternalArrow /></a>
                </div>
              </article>

              <article className="visa-route visa-route-permanent">
                <div className="visa-route-head">
                  <span className="visa-route-icon"><HeartHandshake size={20} aria-hidden="true" /></span>
                  <span className="visa-route-index">03 · PERMANENT RESIDENCE</span>
                </div>
                <h3>Family, investment &amp; other categories</h3>
                <p>
                  NIS names specific permanent-residence visa families. Examples include spouses of Nigerian citizens; certain Nigerians by birth who renounced citizenship and their spouses; investor categories; highly skilled applicants; retirees; and eligible spouses or dependants of permanent-residence holders.
                </p>
                <div className="visa-route-detail">
                  <span className="visa-detail-label">Plan around the exact category</span>
                  <p>
                    Each category has its own eligibility conditions and supporting evidence. A relationship, investment, skill or retirement plan by itself does not establish eligibility. Start with the exact NIS class page and ask the relevant Nigerian authority what evidence and application channel apply to your circumstances.
                  </p>
                  <p className="visa-route-warning">
                    The NIS category list is a starting point, not an approval or a general settlement entitlement. Requirements and application instructions can change.
                  </p>
                </div>
                <div className="visa-route-links">
                  <a className="visa-source-link" href="https://immigration.gov.ng/?echo_kb_faq=which-visa-categories-fall-under-permanent-visas" target="_blank" rel="noreferrer">NIS permanent visa categories <ExternalArrow /></a>
                  <a className="visa-source-link" href="https://immigration.gov.ng/nigerian-visa/" target="_blank" rel="noreferrer">NIS visa classes <ExternalArrow /></a>
                  <a className="visa-source-link" href="https://visa.immigration.gov.ng/" target="_blank" rel="noreferrer">Official visa application portal <ExternalArrow /></a>
                </div>
              </article>
            </div>

             <aside className="visa-residence-note" aria-label="CERPAC and e-CERPAC guidance">
              <span className="visa-residence-icon"><ShieldCheck size={21} aria-hidden="true" /></span>
              <div>
                <span className="visa-detail-label">Residence permits: check your class-specific sequence</span>
                <p>
                  NIS describes CERPAC as a residence permit and identity document for eligible foreign nationals, including categories such as employees, business owners, students, dependants and retirees. Its guidance lists status evidence such as a valid passport and immigration documents, plus employment, business-registration or student evidence where relevant; it describes online application, payment and biometrics for the applicable process. Standard class guidance describes post-entry regularization for many employment routes, while the e-CERPAC page describes pre-entry processing for certain employment classes. These are not one sequence for everyone, so confirm the current process and exact evidence for your visa class before travel.
                </p>
              </div>
              <div className="visa-note-links">
                <a className="visa-source-link" href="https://immigration.gov.ng/combined-expatriate-residence-permit-and-aliens-card-cerpac/" target="_blank" rel="noreferrer">NIS CERPAC guidance <ExternalArrow /></a>
                <a className="visa-source-link" href="https://immigration.gov.ng/e-cerpac-combined-expatriate-residence-permit-and-aliens-card/" target="_blank" rel="noreferrer">NIS e-CERPAC guidance <ExternalArrow /></a>
                <a className="visa-source-link" href="https://cerpac.immigration.gov.ng/" target="_blank" rel="noreferrer">Official e-CERPAC portal <ExternalArrow /></a>
              </div>
            </aside>

            <p className="visa-disclaimer">
              This is independent planning information, not legal advice or a government decision. Requirements may change and can depend on nationality, purpose, duration and individual circumstances. Confirm current documents, fees and steps directly with the Nigeria Immigration Service or the relevant Nigerian embassy/consulate before applying. This website does not submit applications or collect immigration documents.
            </p>
          </div>
        </section>

        <section className="planning-section section" id="plan" aria-labelledby="planning-title">
          <div className="site-container planning-layout">
            <div className="planning-intro">
              <div className="eyebrow"><span className="eyebrow-line" /> A CALMER WAY TO PREPARE</div>
              <h2 id="planning-title">Small steps.<br /><span>Clearer plans.</span></h2>
              <p>
                Use this simple checklist to structure your research. It stays
                in this page only; nothing is submitted or stored.
              </p>
              <div className="planning-note">
                <span className="planning-note-icon"><ShieldCheck size={17} aria-hidden="true" /></span>
                <span>Always confirm current instructions with the relevant official authority.</span>
              </div>
              <a className="text-link" href="#official-sources">
                Browse official resources <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="checklist-panel">
              <div className="checklist-panel-head">
                <div>
                  <span className="panel-overline">YOUR NIGERIA PLAN</span>
                  <h3>Preparation checklist</h3>
                </div>
                <span className="checklist-emblem" aria-hidden="true"><FileCheck2 size={21} /></span>
              </div>
              <div className="progress-meta">
                <span>{completedCount} of {checklist.length} steps checked</span>
                <span>{progress}%</span>
              </div>
              <div className="progress-track" aria-label={`${progress}% complete`}>
                <span style={{ width: `${progress}%` }} />
              </div>
              <div className="checklist-items">
                {checklist.map((item, index) => (
                  <button
                    className={`checklist-item${checkedItems[index] ? " is-checked" : ""}`}
                    type="button"
                    key={item}
                    role="checkbox"
                    aria-checked={checkedItems[index]}
                    onClick={() => toggleChecklistItem(index)}
                  >
                    <span className="checkbox-mark" aria-hidden="true">
                      {checkedItems[index] && <Check size={14} strokeWidth={2.4} />}
                    </span>
                    <span>{item}</span>
                  </button>
                ))}
              </div>
              <div className="checklist-footer">
                <span><Sparkles size={15} aria-hidden="true" /> A planning aid, not an application</span>
                <a href={officialImmigration} target="_blank" rel="noreferrer" aria-label="Open Nigeria Immigration Service in a new tab">
                  NIS <ExternalArrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="official-section section" id="official-sources" aria-labelledby="official-title">
          <div className="site-container">
            <div className="section-heading official-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> SOURCE-LED BY DESIGN</div>
                <h2 id="official-title">The right answer starts<br className="desktop-break" /> with the right source.</h2>
              </div>
              <p>
                Rules can depend on your circumstances and itinerary. Use these
                links to check the latest instructions directly.
              </p>
            </div>

            <div className="official-grid">
              {officialSources.map((source, index) => {
                const Icon = source.icon;
                return (
                  <a
                    className="official-card"
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    key={source.label}
                  >
                    <span className="official-card-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                    <span className="official-card-category">{source.category}</span>
                    <span className="official-card-title">{source.label}</span>
                    <span className="official-card-description">{source.description}</span>
                    <span className="official-card-action">Open official resource <ExternalArrow /></span>
                    <span className="official-card-number">0{index + 1}</span>
                  </a>
                );
              })}
            </div>

            <div className="health-note">
              <span className="health-note-mark">!</span>
              <p>
                <strong>Travel health note</strong> — Entry requirements and health recommendations are not always the same and may depend on your route. Check both official Nigerian information and destination-specific travel health advice before departure.
              </p>
              <a href="https://health.gov.ng/faqs/" target="_blank" rel="noreferrer" aria-label="Review Nigeria Ministry of Health travel information">
                Review guidance <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="advisor-section section" aria-labelledby="advisor-title">
          <div className="site-container advisor-card">
            <div className="advisor-orbit" aria-hidden="true"><span /><span /><span /></div>
            <div className="advisor-content">
              <div className="eyebrow"><span className="eyebrow-line" /> INFORMATION, NOT A DECISION</div>
              <h2 id="advisor-title">A helpful guide.<br /><span>Never a guess.</span></h2>
              <p>
                An AI information assistant is planned for a later milestone.
                It should help explain general topics and point to official
                resources—not decide eligibility, replace qualified legal
                advice, or speak for the government.
              </p>
              <a className="button button-secondary" href="#official-sources">
                Explore trusted resources <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="advisor-stamp" aria-hidden="true">
              <span>INDEPENDENT</span>
              <ShieldCheck size={26} strokeWidth={1.5} />
              <span>SOURCE-LED</span>
            </div>
          </div>
        </section>

        <section className="closing-section" id="about" aria-labelledby="closing-title">
          <div className="site-container closing-inner">
            <div className="eyebrow"><span className="eyebrow-line" /> YOUR JOURNEY, YOUR PACE</div>
            <h2 id="closing-title">Make room for the<br /><span>next chapter.</span></h2>
            <p>Start with a question. Leave with a clearer list of next steps.</p>
            <div className="closing-actions">
              <a className="button button-primary" href="#guides">Explore Nigeria guides <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="button button-text" href={officialImmigration} target="_blank" rel="noreferrer">Visit Nigeria Immigration Service <ExternalArrow /></a>
            </div>
            <p className="closing-disclaimer">
              Immigration Traveler is an independent information guide. It is not a government service and does not provide legal advice. Requirements change; verify details with official authorities.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <a className="brand footer-brand" href="#top" aria-label="Immigration Traveler home">
            <span className="brand-mark" aria-hidden="true"><Compass size={19} strokeWidth={1.65} /></span>
            <span className="brand-wordmark"><strong>immigration</strong><span>traveler</span></span>
          </a>
          <p>Thoughtful planning for the road to Nigeria.</p>
          <div className="footer-links">
            <a href="#guides">Guides</a>
            <a href={`${SITE_BASE}nis`}>NIS directory</a>
            <a href={`${SITE_BASE}apply`}>Apply</a>
            <a href={`${SITE_BASE}contact`}>Contact</a>
            <a href={`${SITE_BASE}terms`}>Terms</a>
            <a href={`${SITE_BASE}privacy`}>Privacy</a>
            <a href="#plan">Checklist</a>
            <a href="#official-sources">Official sources</a>
            <a href={officialImmigration} target="_blank" rel="noreferrer">Nigeria Immigration Service <ExternalArrow /></a>
          </div>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} Immigration Traveler</span>
          <span>Independent information · Verify with official sources</span>
          <a href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>

      {activeGuide && (
        <div
          className="guide-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveGuide(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setActiveGuide(null);
          }}
        >
          <section
            className="guide-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-dialog-title"
            tabIndex={-1}
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Close guide preview"
              onClick={() => setActiveGuide(null)}
            >
              <X size={20} />
            </button>
            <div className="eyebrow"><span className="eyebrow-line" /> {activeGuide.eyebrow}</div>
            <h2 id="guide-dialog-title">{activeGuide.title}</h2>
            <p className="dialog-intro">{activeGuide.description}</p>
            <h3>Questions to research</h3>
            <ul>
              {activeGuide.questions.map((question) => (
                <li key={question}><span><Check size={13} aria-hidden="true" /></span>{question}</li>
              ))}
            </ul>
            <p className="dialog-disclaimer">
              This preview is a planning aid, not a visa category, eligibility assessment, or legal advice.
            </p>
            <a className="button button-primary dialog-source" href={officialImmigration} target="_blank" rel="noreferrer">
              Check the official NIS site <ExternalArrow />
            </a>
          </section>
        </div>
      )}
    </div>
  );
}
