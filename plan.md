# Plan — Selected NIS Directory

## Outcome and scope

Add a separate, responsive Nigeria Immigration Service (NIS) directory experience to Immigration Traveler while leaving the existing travel/visa homepage intact. Select five topics from the user's 25-item list: Passport and Other Travel Documents; Visa and Residency; Border Management; Migration; Investigation and Compliance. This is a focused first directory, not all 25 entries.

Every selected topic must have a clear header and sections for updates/newsletter and documents/resources. Use official public NIS or Nigerian government sources where available. If a department-specific newsletter, document, office list, formal department name, appointment, rank or job title cannot be verified, say so explicitly and link only to the relevant official central source. Do not invent individual officers, IDs, duty stations, or operational records. Keep user-supplied job titles illustrative unless verified as official NIS positions.

## Implementation approach

- Add a dedicated `/nis` route and a NIS-directory page; do not replace, rename, or restructure the existing Immigration Traveler homepage.
- Keep directory records in a typed static data module so verified descriptions, source URLs, updates, and documents can be edited without coupling them to layout.
- Provide a short overview, a verified-versus-illustrative notice, searchable/selectable topic cards, and topic detail panels with Header, About, Updates, and Documents areas.
- Add only source-backed organizational/rank and location notes where research verifies them; otherwise direct users to official NIS channels.
- Add a modest navigation link from the current homepage to the directory and a way back. Preserve current dark visual system on the homepage; use a restrained NIS-inspired green/white palette within the separate directory while clearly stating that this is an independent information project and not an official NIS site.
- Directory search/filtering remains client-side. The user later explicitly approved a separate Manus sign-in and account milestone that uses the existing backend and database; do not collect a separate app password.

## Project structure

- `client/src/App.tsx`: add `/nis` routing while preserving the homepage and fallback route.
- `client/src/pages/NisDirectory.tsx` and `NisDirectory.css`: directory page layout, interactions, accessibility, and responsive styling.
- `client/src/data/nisDirectory.ts`: typed, source-backed content for the five selected topics, including explicit provenance/status, central official update links, and official document/resource links.
- `client/public/manus-routes.json`: declare `/` and `/nis` for the Webdev route manifest.
- `client/src/pages/Home.tsx` / `Home.css`: add a non-disruptive link to the separate directory only.
- `TODO.md`: retain completed homepage outcomes and record the narrowed directory scope and exact deliverable clauses.

## Design decisions

Reuse the existing project's visual identity rather than redesigning Immigration Traveler: the current homepage stays dark, premium, restrained, and responsive. The new NIS directory is a distinct but connected public-information experience with a Nigerian government-inspired editorial treatment: deep evergreen, paper white, muted gold details, clear institutional headings, and readable sans-serif body type. Use compact topic navigation and stacked editorial panels instead of a dense table. Use visible source labels and “not confirmed” badges to distinguish verified official structure from user-supplied examples. Interaction is deliberately simple: accessible search/filter, clear active topic, visible official links, and no account or document-upload affordances.

## Dependencies and serving

The user approved enabling server/database capabilities for the account milestone. Keep the Vite/React static frontend build at `dist/public`, serve it with the existing Express application, and route `/api/*` to Express before SPA fallback. Preserve `/api/health` and OAuth/tRPC endpoints; unknown API paths return JSON 404. Keep the route manifest synchronized with React routes and verify TypeScript, tests, production build and HTTP responses before publishing.

## Manus account milestone

Use the existing Manus OAuth/session integration and existing `users` table. New and returning visitors continue through Manus; do not create a standalone password system. The homepage and five-topic NIS directory remain public. Add `/login` and `/dashboard`; after project-validated, state-validated sign-in, redirect to the fixed dashboard. Only display the signed-in user's name, email and member-since date; expose no OAuth ID, DB ID, role, login method or last-sign-in data. Include sign-out and clearly disclose that there is no application tracking, order processing, document vault or premium delivery in this release. Do not introduce payment flows or gather immigration documents.

## Delivery boundaries

The account implementation is preserved in this public GitHub repository and in a separate Manus-managed checkpoint, with each repository's history kept intact. Publishing is distinct from GitHub visibility: the website remains owner-only until the user chooses Public on the publish result card. The existing `immigrationtraveler.org` is unconnected; do not purchase another domain or change DNS without an explicit request.
