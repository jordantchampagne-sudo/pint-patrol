# Pint Patrol 2.0 Roadmap

## Scope and priorities

**The Monday course submission comes first.** This is a post-submission backlog, not permission to change assignment-critical functionality before delivery. The plan assumes version 1.0 has been successfully submitted. Keep a recoverable version 1.0 release and develop later work separately.

The existing app uses Expo and React Native, React Navigation, Axios, reusable components and hooks, and Open Brewery DB. Its themes are Dark, Light, Classic, and Community (the Pride theme). Pip-Pip, Keggie, and Muggsy are part of the existing experience. Phase names are planning categories, not a promise that every feature ships.

**Priority:** P1 = first post-submission milestone; P2 = next foundation; P3 = exploratory/optional. **Complexity:** Low, Medium, or High relative to this project. Hours are rough, hands-on estimates for one developer, excluding waiting for reviews, hardware shipping, external approvals, and major scope changes. They are ranges, not commitments or elapsed-time estimates. Tasks can overlap, so adding estimates does not produce a reliable schedule.

Each checkbox is future work. Task IDs in the **Depends on** column identify actual prerequisites; a dash means there is no other roadmap-task prerequisite. All tasks remain subject to the submission-first gate.

## Priority order and suggested sequence

1. **P1: stabilize and present 1.0** — A1-A8: device testing, accessibility, screenshots, documentation, web deployment, and an Android build. Fix regressions as they are found; test on real devices where available.
2. **P1/P2: establish trustworthy data** — start B1-B3 with A work; use source records and a human verification workflow before publishing brewery additions. Start E1 in parallel.
3. **P2: build a small vertical slice** — C1-C3, then D1-D3: import a few verified breweries into SQL Server, expose them through a read-only API, and consume them in a separate app build. Keep the existing Open Brewery DB flow available.
4. **P2: extend carefully** — B4-B6, D4-D5, and E2-E4: expand coverage, visits, notes, content, and resources. Work on Keggie and Muggsy after the Search screen is finished.
5. **P3: experiment without blocking the core app** — F1-F3 for NFC/RFID, G1-G2 for other products, and H1-H3 for kiosk hardware. Choose one small prototype at a time; successful experiments can become separately scoped releases.

## Phase A: post-submission polish

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **A1** Android: test Search, Results, Details, guide, themes, navigation, errors, safe areas, and smaller screens on a physical device; record defects. | P1 | Medium | 6-10 | — | Native QA evidence |
| [ ] **A2** iOS: run the same flow on a simulator and, if available, a physical device; document OS/device and unresolved issues. | P1 | Medium | 6-12 | — | Cross-platform validation |
| [ ] **A3** Audit screen-reader labels, focus order, touch targets, contrast, reduced motion, and keyboard access where applicable; fix verified issues. | P1 | High | 12-24 | — | Accessible design |
| [ ] **A4** Test large font scales, wrapping, and scroll fallback across screens and themes; fix clipping without shrinking touch targets. | P1 | Medium | 8-16 | — | Inclusive responsive UI |
| [ ] **A5** Capture representative Android, iOS, and web screenshots, including themes; label device and state. If iOS hardware is unavailable, identify simulator captures. | P1 | Low | 3-6 | A1, A2 | Presentation assets |
| [ ] **A6** Improve README setup, screenshots, feature descriptions, limitations, attribution, and test/build instructions; check course terms and choose an appropriate license before publishing. | P1 | Low | 4-8 | A5 | Professional documentation |
| [ ] **A7** Export the existing web app and deploy to GitHub Pages; verify repository base path, assets, refresh/deep links, browser behavior, and API CORS. Pages hosts static files, not a server API. | P1 | Medium | 6-12 | — | Public live demo |
| [ ] **A8** Generate and install a signed Android APK for testing/distribution; document build profile, signing custody, versioning, and release procedure. An APK is distinct from a Play Store AAB. | P1 | Medium | 5-10 | A1 | Installable deliverable |

## Phase B: brewery data expansion

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **B1** Define a Calgary candidate dataset and field checklist; identify duplicates and gaps against Open Brewery DB without assuming every missing search result is missing upstream. Start with a small sample. | P1 | Medium | 6-12 | — | Local data research |
| [ ] **B2** Record brewery sources, URLs, field-level evidence, verification dates, status, and conflicts; require a person to verify each proposed change before publication. | P1 | Medium | 8-16 | B1 | Provenance and data quality |
| [ ] **B3** Prepare a small Open Brewery DB contribution: check current upstream schema and rules, edit the correct dataset once, validate, and open a PR. Personally verify every row and follow the current bot checklist; repeat verification after changes. Maintainers decide acceptance. | P1 | Medium | 6-12 | B2 | Open-source contribution |
| [ ] **B4** Extend the verified collection to Alberta in batches; revisit stale or conflicting records, closed businesses, and multiple locations. | P2 | High | 20-40 | B2 | Regional dataset |
| [ ] **B5** Prototype private brewery notes, visits, and optional reviews with explicit ownership, moderation/publication choices, and source separation; do not treat a user's opinion as verified brewery metadata. | P2 | High | 18-36 | C2, D4 | User-centered persistence |
| [ ] **B6** Plan brewery crawls with ordered stops, travel information, opening-hour checks, safe-ride links, and a way to revise plans. Maps/routing are optional and require separate provider, cost, and licensing decisions. | P3 | High | 20-40 | B4, D3 | Applied travel planning |

## Phase C: custom database

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **C1** Validate the logical model below with example breweries, beers, visits, sources, and nullable/duplicate cases. Decide identifiers and data ownership. | P2 | Medium | 8-16 | B2 | Data modeling |
| [ ] **C2** Implement SQL Server schema, constraints, indexes, migrations, and seed fixtures; test creation, rollback, referential integrity, and backups. No production data is required. | P2 | High | 16-32 | C1 | Relational database engineering |
| [ ] **C3** Import a small verified Calgary sample with provenance, duplicate/conflict reporting, idempotent re-runs, and a rollback path. Never overwrite a conflicting record silently. | P2 | High | 12-24 | C2, B2 | ETL and data quality |

### Normalized SQL Server design

Proposed logical 3NF starting point; validate requirements and SQL Server version before writing migrations. `PK` is a primary key; `FK` is a foreign key; `?` means nullable. Use `bigint` identity keys internally, `nvarchar` for names/text, `datetimeoffset` for instants, `date` for date-only values, and `decimal` for measured values. Store country/region codes where verified, not invented. Index foreign keys and common search filters after measuring queries.

| Table | Columns and relationships | Important constraints |
|---|---|---|
| **Breweries** | `BreweryId` PK; `Name`; `BreweryType`; `WebsiteUrl?`; `Phone?`; `Status`; `UpdatedAt`. | A brewery is an organization, not a physical location. Check permitted statuses; do not make name alone unique. |
| **Taprooms** | `TaproomId` PK; `BreweryId` FK; `Name?`; `Address1?`; `Address2?`; `City`; `Region?`; `PostalCode?`; `Country`; `Latitude?`; `Longitude?`; `Status`. | One brewery can have zero or many locations. Validate coordinate ranges and require latitude/longitude together; do not infer coordinates. |
| **BeerStyles** | `BeerStyleId` PK; `Name`; `ParentStyleId?` FK to BeerStyles; `Description?`. | A style is stored once and may have substyles; prevent self-parenting and cycles in application validation. |
| **Beers** | `BeerId` PK; `BreweryId` FK; `BeerStyleId?` FK; `Name`; `AbvPercent?`; `Ibu?`; `Description?`; `Status`. | Many beers per brewery and style. Check plausible ABV/IBU ranges; unknown measurements remain null. A future many-style requirement needs a junction table. |
| **Events** | `EventId` PK; `TaproomId` FK; `Name`; `StartsAt`; `EndsAt?`; `Description?`; `EventUrl?`. | Store offsets/time-zone policy explicitly; `EndsAt` must not precede `StartsAt`. An event belongs to one location in this first model. |
| **Users** | `UserId` PK; `DisplayName?`; `CreatedAt`. | Minimal ownership record; credentials/identity come from the chosen authentication provider, not a plaintext password column. |
| **Visits** | `VisitId` PK; `UserId` FK; `TaproomId` FK; `VisitedAt`; `PrivateNote?`. | A visit belongs to one user and location. Derive brewery through the taproom instead of duplicating it. |
| **TastingNotes** | `TastingNoteId` PK; `UserId` FK; `BeerId` FK; `VisitId?` FK; `ObservedAt?`; `Appearance?`; `Aroma?`; `Flavor?`; `Notes?`. | Private by default; optional visit must belong to the same user, enforced transactionally or with a composite FK. Verify beer availability at a visit only if the product actually tracks it. |
| **Sources** | `SourceId` PK; `Name`; `Url?`; `Publisher?`; `AccessedAt`; `LicenseNotes?`. | Capture an independently identified source and its access date; do not assume permission to republish its text. |
| **BrewerySources** | `BreweryId` FK; `SourceId` FK; `FieldName`; `ObservedValue?`; `VerifiedAt`; `Verifier`; `VerificationStatus`. | Composite PK or surrogate key with an appropriate uniqueness rule; preserve history when values change. Never mark an automated inference as human-verified. |
| **ExternalIdentifiers** | `ExternalIdentifierId` PK; `BreweryId` FK; `Provider`; `ExternalId`. | Unique `(Provider, ExternalId)`; retain the Open Brewery DB ID separately from the local key. Resolve duplicates explicitly. |
| **Reviews** | `ReviewId` PK; `UserId` FK; `BreweryId?` FK; `BeerId?` FK; `Rating?`; `Body?`; `Visibility`; `CreatedAt`; `UpdatedAt?`. | Check exactly one target is set and rating is within the chosen scale. Public reviews require moderation and abuse handling; separate reviews from private tasting notes. |

For source-backed beers, styles, events, and resources, add dedicated junction tables such as `BeerSources(BeerId, SourceId)` and `EventSources(EventId, SourceId)` with real foreign keys rather than an unenforced generic target ID. If citations need field-level history, include the field and verification metadata. Safe-ride services will need separately modeled `RideProviders`, service areas, contacts, and citations; do not hard-code them into breweries. Crawl planning would need a plan and ordered-stop junction table, rather than a comma-separated list.

**Privacy and integrity:** define retention, export/deletion, and access controls before storing personal visits or notes. Do not collect location history by default. Use parameterized queries, least-privilege database accounts, migrations, backups, and tested restore procedures. Restrict editorial/source changes to authorized staff and audit them. These are design requirements, not features currently implemented.

## Phase D: custom API

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **D1** Write an OpenAPI contract, sample requests/responses, error model, pagination, filters, ownership, authentication, and authorization rules. | P2 | Medium | 8-16 | C1 | API design |
| [ ] **D2** Build the read-only brewery, beer, and style endpoints over SQL Server, with validation, migrations, integration tests, structured errors, and health checks. | P2 | High | 20-40 | C2, D1 | Full-stack API |
| [ ] **D3** Connect a separately configured app build to the custom API; compare a verified sample with Open Brewery DB and retain the current provider as a deliberate option. Test offline/error states. | P2 | High | 16-32 | C3, D2 | End-to-end integration |
| [ ] **D4** Add authenticated visits, tasting notes, and reviews; enforce user ownership, private-by-default data, rate limits, moderation for public reviews, and deletion/export policy. | P2 | High | 24-48 | D2 | Secure persistence |
| [ ] **D5** Add sourced events and safe-ride resource endpoints, location filtering, verification/expiry dates, and a human maintenance process. Clearly identify stale or unavailable information. | P2 | High | 16-32 | D2 | Community resource API |

### Recommended stack and contract

Start with **ASP.NET Core Web API (C#), SQL Server, EF Core migrations, and OpenAPI**. This fits the requested SQL Server design and provides a strongly typed server; use the supported .NET LTS release available when implementation starts. Keep the current Expo/React Native client and Axios. Use a standard identity provider for authenticated features, not a homegrown password system. Choose hosting, managed SQL, secrets management, and budget only after a local vertical slice works; do not place database credentials in the client or repository.

Candidate routes, all under `/api/v1`:

- `GET /breweries`, `GET /breweries/{id}`, and `GET /breweries/{id}/beers`.
- `GET /beer-styles`, `GET /beer-styles/{id}`, and `GET /beers/{id}`.
- `GET /reviews?breweryId=...` or `?beerId=...`; authenticated `POST /reviews`, `PATCH /reviews/{id}`, and `DELETE /reviews/{id}` subject to ownership and moderation.
- `GET /events` with location/date filters and `GET /events/{id}`.
- `GET /safe-ride-resources` with country/region/city filters and `GET /safe-ride-resources/{id}`.

Define actual JSON schemas before implementation. Lists need bounded pagination and stable ordering, validated filters, and explicit empty results. Use appropriate HTTP status codes and a consistent error envelope; distinguish upstream failure from an empty dataset. Keep administrative creation/editing endpoints separately authorized. Add HTTPS, rate limiting, integration tests, source/last-verified metadata, and a versioning/deprecation policy. Avoid collecting user location unless explicitly needed and consented to.

## Phase E: educational content

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **E1** Define content/source records, attribution, access dates, review status, correction workflow, and a consistent disclaimer for educational information. | P1 | Medium | 6-12 | — | Research and editorial process |
| [ ] **E2** Expand the Beer Glossary and brewing basics curriculum with a small reviewed batch, clear language, and relevant sources. | P2 | Medium | 12-24 | E1 | Educational UX |
| [ ] **E3** Create original, sourced style guides, food pairings, glassware guidance, and beer history; note uncertainty and avoid presenting subjective pairings as rules. | P2 | High | 20-40 | E1 | Research and content design |
| [ ] **E4** Explore meaningful roles for Keggie and Muggsy on other screens after Search is finished; prototype without obstructing controls, readability, accessibility, or smaller screens. | P2 | Medium | 8-16 | — | Character-led design |

Write original summaries in your own words, link to sources, and verify any third-party media rights. Do not copy copyrighted text. Attribution is not a substitute for permission to reuse protected material.

## Phase F: RFID / NFC integration

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **F1** Research compatible NFC/RFID tags and readers, tag placement on cans/bottles/menus/displays, phone support, costs, power, and privacy; choose one concrete demo. | P3 | Medium | 8-16 | — | Hardware feasibility |
| [ ] **F2** Prototype an ESP32 **or** Arduino reader, then document how the alternative could be integrated. Read a test tag, resolve a safe identifier, and show a verified beer/style/education record. | P3 | High | 20-40 | F1, D2, E2 | IoT-to-API integration |
| [ ] **F3** Prototype phone tap-to-learn using the chosen supported native NFC approach or a tested HTTPS link on an NDEF tag; test Android and iOS, unsupported devices, offline behavior, and consent. | P3 | High | 20-40 | F1, D3, E2 | Mobile hardware integration |

**Proposed flow:** a patron taps a tagged can, bottle, menu item, or display. An NDEF HTTPS URL or reader-supplied opaque identifier resolves to a published record, which displays brewery, beer, style, and original sourced educational content. Phones and readers do not necessarily support every RFID frequency or tag technology. Test tags on real packaging: metal and liquid can affect read reliability. Native NFC modules not bundled with Expo Go generally require a development build; verify current Android/iOS capabilities and entitlements for the selected library. A development build is not needed just to open a compatible standard URL with the operating system.

Treat every tag payload as untrusted: validate IDs and URLs against an allowlist, use HTTPS, avoid personal data on tags, and handle unknown/offline tags gracefully. Ordinary tags can be copied; a tag ID or link is not proof of authenticity, age, payment, or identity.

## Phase G: other product types

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **G1** Investigate wine, whisky, tequila, mead, cider, and coffee: producers, styles, ingredients, terminology, sources, regional rules, and nonalcoholic differences. | P3 | Medium | 10-20 | E1 | Domain research |
| [ ] **G2** Design and prototype one additional category behind a separate product decision; test which parts of the schema, API, source tracking, accessibility, themes, and UI can genuinely be reused. | P3 | High | 20-40 | G1, C1, D1 | Extensible architecture |

Keep a shared producer/location, product, source, and educational-content core only where the concepts really match; use category-specific tables and validation for beer, wine, spirits, cider, mead, or coffee. Do not force coffee into alcohol-specific fields. Consider age-related and jurisdiction-specific requirements before any deployment involving alcohol; no sales or identity-verification feature is implied.

## Phase H: kiosk edition

| TODO | Priority | Complexity | Hours | Depends on | Portfolio value |
|---|---|---|---:|---|---|
| [ ] **H1** Prototype the exported web app on a Raspberry Pi with a compatible touchscreen and browser kiosk mode; test touch, display scaling, performance, accessibility, and recovery. | P3 | High | 16-32 | A7 | Embedded UI |
| [ ] **H2** Evaluate Arduino UNO Q as a separate kiosk target: confirm compatible display/carrier, power, browser performance, Linux/MCU integration, and cost; prototype only after feasibility checks. | P3 | High | 16-32 | — | Alternative SBC evaluation |
| [ ] **H3** Add a limited offline cache with freshness and source dates, safe update/recovery, kiosk auto-start, and an idle reset; test network loss and reboot. Sketch a 3D-printed enclosure with ventilation, cable access, serviceability, and touchscreen mounting. | P3 | High | 24-48 | H1, D3 | Deployment and physical design |

Use the web build for the first kiosk prototype rather than assuming Android/iOS binaries run on Linux. A locally hosted static build can work without GitHub Pages being reachable after setup, but live brewery data still needs network access unless explicitly cached. Define which content may be cached, how it expires, and what the user sees when it is stale; never silently present old opening hours or ride contacts as current. Secure kiosk administration, OS updates, physical ports, power loss, and restarts. Validate ventilation and electrical safety before building an enclosure. UNO Q feasibility does not imply it is a drop-in replacement for a Raspberry Pi.

## Reference starting points

- [Open Brewery DB contribution guidelines](https://github.com/openbrewerydb/openbrewerydb/blob/master/CONTRIBUTING.md) and [dataset/schema](https://github.com/openbrewerydb/openbrewerydb). Recheck current rules when submitting.
- [Expo: deploy a website](https://docs.expo.dev/deploy/web/) and [GitHub Pages publishing guide](https://docs.expo.dev/guides/publishing-websites/).
- [Expo: adding custom native code](https://docs.expo.dev/workflow/customizing/).
- [Arduino UNO Q user manual](https://docs.arduino.cc/tutorials/uno-q/user-manual/) and [UNO Media Carrier kiosk tutorial](https://docs.arduino.cc/tutorials/uno-media-carrier/kiosk-mode-display/). Verify hardware availability, compatibility, and cost at prototype time.
