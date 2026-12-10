# TODO — Immigration Traveler: Nigeria Guide Homepage

## Responsive homepage visual and navigation — complete
- [x] Build a responsive homepage with the requested dark, premium chrome-and-glass visual direction.
- [x] Include lightweight motion that does not block controls and remains practical on mobile.
- [x] Provide mobile-friendly navigation with clear ways to reach homepage sections and guide content.

## Nigeria-focused hero and primary actions — complete
- [x] Explain in the hero that Immigration Traveler is a guide for people planning to visit or move to Nigeria.
- [x] Include clear actions to explore Nigeria guides and begin planning.

## Guide entry points — complete
- [x] Provide guide entry points for visiting Nigeria, work and business, study, and moving or joining family.
- [x] Do not imply that these guide topics are official visa categories or guarantee eligibility.

## Practical planning checklist — complete
- [x] Provide a practical travel-preparation checklist entry point for organizing research and next steps.
- [x] Keep the milestone informational; do not request sensitive identity documents or present a checklist as a submitted government application.

## Official-source links — complete
- [x] Prominently link to the Nigeria Immigration Service and relevant official resources for current requirements and applications.
- [x] Make it clear that requirements can change and visitors should verify details with official authorities.

## Nigeria visa and residence guidance — complete
- [x] Add clear visitor-visa guidance, including a Nigeria Immigration Service-listed Tourism Visa F5A planning checklist, its stated stay/entry conditions, and an explicit warning that tourism status does not authorize employment.
- [x] Add temporary-residence guidance with conditional employment and study document examples, explain that residence-permit steps vary by class, and distinguish standard post-entry CERPAC regularization guidance from e-CERPAC instructions that apply to certain classes.
- [x] Summarize the broad permanent-residence visa category families named by NIS without implying that the list establishes an individual's eligibility.
- [x] Link the relevant statements to NIS class-specific guidance and official application portals; state that nationality, purpose, duration and individual circumstances affect requirements and that users must verify current instructions with NIS.

## Independence and advice disclosures — complete
- [x] Clearly state that Immigration Traveler is independent and is not a government service or legal adviser.
- [x] Describe any AI or informational guidance as general information, not legal advice or an official decision.

## Milestone boundaries — complete
- [x] Deliver the homepage as a polished public-facing prototype; do not imply that customer accounts, application tracking, document vaults, or secure storage are operational in this milestone.

## Separate NIS directory — selected topics
- [x] Add a separate `/nis` directory experience and a clear link from Immigration Traveler; preserve the existing homepage and provide a return path.
- [x] Include only five topics selected from the supplied list: Passport and Other Travel Documents; Visa and Residency; Border Management; Migration; Investigation and Compliance. Do not add all 25 listed areas.
- [x] Give every selected topic a header and sections for newsletter/updates and documents/resources. Use official sources; if a department-specific newsletter or document cannot be verified, state that clearly and link to the official central resource instead of inventing one.
- [x] Ground organizational facts in publicly verifiable NIS or Nigerian government sources. Distinguish confirmed departments/directorates/units from user-supplied or illustrative topic names.
- [x] Distinguish verified officer ranks and job titles from illustrative titles. Do not invent officers, ID numbers, appointments, operational records, confidential data, or unsupported reporting relationships.
- [x] Include only publicly supported hierarchy, command/location, and service information; link to official channels when detailed office lists or unit material are unavailable.
- [x] Make the directory responsive, searchable/filterable, accessible, and clearly independent from NIS.
- [x] Keep `client/public/manus-routes.json` synchronized with implemented pages.
- [x] Validate changed code with TypeScript, static build, automated tests, and HTTP/route checks.
- [x] Preserve this public GitHub repository and its existing history while adding the approved Manus sign-in and account source; keep unrelated repository files intact.
- [x] Publish the server-backed website and make it public; verified live at https://ngpath-i3bvfxqj.manus.space. The GitHub repository's visibility is separate from website visibility.

## Manus customer sign-in and self-only account dashboard — implemented
- [x] Use Manus OAuth for new and returning users; do not collect a separate app password.
- [x] Keep public travel and NIS guidance available without sign-in, and add `/login` and `/dashboard` routes.
- [x] Bind OAuth state/session to this project, use a fixed dashboard redirect, expose only the current user's name, email and member-since date, and provide sign-out.
- [x] Explain that the account does not yet include application tracking, orders, document storage or premium downloads.
- [x] Unknown `/api/*` routes return JSON 404 before SPA fallback; automated tests, type check and build passed after final hardening.
