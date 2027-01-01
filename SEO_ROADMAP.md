# Central Valley Pure Water SEO Roadmap

Last updated: 2026-12-31

## 2026-12-31 bounded sprint — strengthen the Merced repair evidence

- Rechecked both public 95340 fixtures against the [State Water Board boundary layer](https://gispublic.waterboards.ca.gov/portalserver/rest/services/Drinking_Water/California_Drinking_Water_System_Area_Boundaries/FeatureServer/0): one intersecting jurisdictional record for **CA2410009, City of Merced**, at each point. Both Vercel and the connected Sites backend returned zero providers and `privateWellPath: true` after the exact-address step. A boundary is not billing confirmation; a no-match is not proof of a private well.
- The [2025 CCR certification packet](https://ear.waterboards.ca.gov/Home/ViewCCR?PwsID=CA2410009&Year=2025&isCert=true) independently lists the Civic Center and Main Library as report distribution sites and includes an English report attachment. Distribution does not establish the supplier at an address. The City-hosted report URLs returned 403 to the audit client; do not call them broken for all visitors. Use the [State system record](https://sdwis.waterboards.ca.gov/PDWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=3051&tinwsys_st_code=CA&wsnumber=CA2410009) as an additional verification source.
- Main `70420f5` still matched READY production. Homepage, Water Check, Services, Financing, Partners, all eight city pages, sitemap and robots passed public HTML checks. Clean install, lint, build and eight tests passed; protected blobs and product-image references unchanged. No public release, test lead, instrumentation change, or customer replay.
- Sites still showed 15 saved records (Aug 23–Dec 7 Pacific), all pending Notion and email; warehouse/collector access remained unverified (collector project not found; private monitor returned 401). No lead or visitor conversion measurement claimed.

| Priority | Search intent and market | Existing destination | Outcome to verify |
| --- | --- | --- | --- |
| 1 | Merced CCR / water supplier by ZIP; Manteca and Elk Grove report lookup | Local city guide → `/water-check` with provider confirmation | Correct public supplier or explicitly unverified source |
| 2 | Modesto, Stockton, Tracy, Turlock and Sacramento ZIP report / hard water | Existing city guide → `/water-check` | Report read before optional contact |
| 3 | Sacramento/Elk Grove or Modesto softener installation or replacement; Stockton whole-house filtration; Tracy RO; Turlock/Merced private well | Existing city guide and relevant service page | Qualified call or acknowledged inquiry |
| 4 | Water treatment financing, all eight markets | Existing city/service page → `/financing` | Financing click; never infer application or approval |

- Public results surfaced the Merced guide and the official CCR notice; regional service providers surfaced for the conversational Sacramento/Elk Grove equipment query. The older Merced search snapshot still referenced removed price language; production HTML did not show it. These are qualitative results, not search volumes, rankings, or verified AI citations. Next: keep launch expansion on hold while the authorized repair validates backend geometry and no-match handling and reconciles durable lead delivery. Keep this documentation in draft PR #10.

## 2026-12-29 bounded sprint — verify ZIP matching and lead capture before expansion

- On the live Vercel deployment matching GitHub main `70420f57d60a1367cf3dff47632b7a4892d7a947`, five of eight sampled launch ZIPs returned a public-water supplier and records at the ZIP step: Modesto, Stockton, Tracy, Turlock, and Sacramento.
- Manteca 95337 and Elk Grove 95624 required an address; with municipal/district public-address fixtures they returned CA3910005 (9 records) and CA3410008 (5 records). Address verification itself is not a defect and should remain where needed.
- Merced 95340 asks for an address, but both Merced City Hall and the county Main Library geocoded as point addresses and still returned HTTP 200, zero providers and the private-well path. The direct Sites response for the library matched Vercel’s: no mapped active community boundary at the point. Verify the actual suppliers with the utility, then inspect the live Sites service-area geometry, coverage and no-match handling for CA2410009. Do not assign a utility by ZIP or treat a missing polygon as proof of a private well. Add public-address fixtures under the separately authorized repair. City-name search is not supported by the protected ZIP input.
- The 15 durable Water Check records (Aug 23–Dec 7 Pacific) still have pending Notion and email statuses. A Notion-only QA entry is not evidence of website delivery. No lead was submitted or replayed. Shared collector Sites metadata returned project-not-found; the private monitor returned 401. Client source matched production; no tracker change, collector receipts, QA totals, or conversion claims.
- Search sample: the Water Check, service-area hub and Merced page surfaced in public search results (the Merced snapshot still referenced removed pricing language; live HTML did not). Official CCR sources surfaced for Merced and Manteca. A commercial sample showed Modesto repair/installation and Central Valley treatment competition, not search volume or verified AI citations.

| Priority | Query and market | Existing destination | Outcome to verify |
| --- | --- | --- | --- |
| 1 | Water quality by ZIP / city CCR: Merced, Manteca, Elk Grove | Local guide → `/water-check`; direct utility link when confirming service | Resolve supplier, review report, then confirm durable lead delivery |
| 2 | ZIP report / hard water: Modesto, Stockton, Tracy, Turlock, Sacramento | Matching city guide → `/water-check` | Public report and actively chosen household sizing |
| 3 | Softener installation or replacement (Modesto/Elk Grove), whole-house filtration (Stockton), RO (Tracy), well-water criteria (Turlock/Merced) | Existing local and service pages | Qualified call or inquiry |
| 4 | Financing after system comparison, all eight markets | `/services` or local guide → `/financing` | Verified financing clicks; never infer approval |

- No site release recommended while the protected matching/delivery issues and analytics access are outstanding. Keep the existing Turlock CCR correction queued. Preserve all protection and no-price/no-default checks.

## 2026-12-24 bounded sprint — connect the Services hub to the Water Report

- The Services hub hero sent visitors to a call or quote explainer, despite the detail pages already routing to the report. Make the free ZIP-based report the hub’s main action, keep click-to-call, distinguish well water from utility records, and give financing a visible next step without public prices. Update only the hub’s sitemap timestamp.
- Verified that the [City of Turlock’s 2025 CCR](https://www.cityofturlock.org/_pdf/files/CCR_2025.pdf) is available for CA5010019; the existing Turlock page and a protected rendered test still say the 2025 report is unavailable. Preserve the test this sprint. Coordinate a separately approved, source-backed page and expectation update.
- Qualitative search spot-checks: official provider pages compete for Stockton ZIP/CCR questions; local installer results and a homeowner discussion surfaced for Elk Grove softener installation/replacement. These are intent/competition signals, not estimates of volume, ranking lift or AI citations. No Search Console data was available.

| Priority | Market and query intent | Existing destination | Outcome to verify |
| --- | --- | --- | --- |
| 1 | All eight markets: water quality by ZIP, city CCR, hard water | `/areas/{city}` → `/water-check`; Turlock source refresh queued | Report completed before optional contact |
| 2 | Modesto / Elk Grove: softener installation or replacement | `/services/water-softeners` and respective city guide | Qualified inquiry or call |
| 3 | Stockton: whole-house filter; Tracy: RO installation; Turlock / Merced: private well planning | Relevant city and existing service page | Confirmed public supplier or private-well next step |
| 4 | Central Valley: compare systems or research financing, including Manteca and Sacramento | `/services` → `/water-check` or `/financing` | Report start or financing click |

- Primary bottleneck remains lead delivery: 15 durable records from Aug 23 through Dec 7 Pacific, all marked pending for Notion and email. Treat submitted records, Notion delivery and qualified organic inquiries separately. Shared collector returned project-not-found, so no event change, receipt testing, or traffic claims. Next: verify the CVPW-only destination and repair routing in the separately authorized workflow; restore collector access before changing instrumentation.

## 2026-12-22 bounded sprint — connect service intent to the Water Report

- Audited the five highest-intent service pages and found that each exposed phone and financing paths but none linked to the primary `/water-check` funnel.
- Added a prominent free Water Report action, provider-first public-record disclosure, ZIP-lookup callout, and persistent navigation/footer link across the shared service-page experience. Phone and financing paths remain available.
- Added rendered regression coverage for the water-softener, whole-home filtration, reverse-osmosis, well-water, and city-water pages, including canonical, schema, call, financing, no-price, and provider-neutral checks.
- Current query-to-page priorities: Modesto water-softener installation → `/services/water-softeners` and `/areas/modesto`; Stockton whole-house filtration → `/services/whole-home-water-filtration` and `/areas/stockton`; Tracy reverse-osmosis installation → `/services/reverse-osmosis` and `/areas/tracy`; water quality by ZIP and city water report → `/water-check` plus the eight city pages.
- Live SERP samples and official public-water sources support the selected report and buyer-intent themes, but no connected Search Console or reliable volume tool was available. Search volume, clicks, and ranking changes are not claimed.
- Protected Water Check files and lead endpoints were not changed. Traffic measurement remains limited until authorized shared-collector access is available.

### Next priority

1. Repair the protected CVPW-only Notion/email lead-routing workflow under separate owner authorization.
2. Obtain authorized read access to the shared traffic collector, then validate accepted-submission and funnel-event support before changing the tracker.
3. Use connected Search Console query/page and lead-outcome data to select the next city-service improvement.

## 2026-12-17 bounded sprint — publish the Merced Water Report path

- Chose deployment completion over adding pages: production was one commit behind GitHub `main`, leaving Merced as the only priority city without a direct `/water-check` entry link.
- Verified the exact `main` artifact routes every priority city into the free Water Report, keeps financing and phone paths visible, and preserves the protected `/water-check` files and visible markers.
- Re-ran a clean dependency install, lint, seven rendered/integration tests, and the production build. No package or dependency files changed.
- Current SERP evidence (2026-12-17) continues to show commercial competition for Modesto water-softener installation and Stockton whole-house filtration. California's public CCR directory and Safe to Drink guidance support provider-first report intent. No connected Search Console or reliable volume tool was available, so search volume and Google click outcomes are not claimed.
- Measurement remains incomplete: the live tracker records page views, heartbeats, phone/email/text clicks, and form starts, but not accepted submissions, funnel steps, validation categories, financing clicks, or distinct Gemini/Grok/Copilot attribution. The shared collector database is not accessible in this workspace, so no traffic totals are reported.
- Durable lead storage is reachable and contains 15 submissions through 2026-12-08, but all 15 still show pending Notion and email delivery. Repair remains outside SEO authority because the lead route is protected.

### Next priority

1. Repair the protected CVPW-only Notion/email lead-routing workflow under separate owner authorization.
2. Obtain authorized read access to the shared traffic collector, then validate accepted-submission and funnel-event support before changing the tracker.
3. Use connected Search Console query/page data to choose the next city-service conversion improvement; do not add pages from estimated volume.

## 2026-12-15 bounded sprint — financing-provider neutrality

- Removed the financing provider name and provider-specific credit-inquiry claims from the public `/financing` and `/partners` page copy while preserving financing availability, lender-controlled terms, the secure application path, `/water-check`, and phone CTAs.
- Removed unsupported warranty and referral-reward claims from those public pages; referral-code continuity remains intact without promising a reward or outcome.
- Removed the protected homepage launcher from the homepage render after preview QA showed that it exposed an older provider-specific financing claim and an unverified warranty claim. The protected launcher file and the full `/water-check` experience remain byte-for-byte unchanged; the homepage retains multiple direct links into `/water-check`.
- Routed Merced and every other city page into the free Water Report before the phone option; pages with verified ZIP context keep their prefilled ZIP while Merced uses the generic lookup.
- Added rendered regression coverage requiring both pages to remain provider-neutral and free of public package prices.
- Preserved every protected Water Check blob unchanged.
- Current query-to-page priorities: Modesto water-softener installation → `/services/water-softeners` and `/areas/modesto`; Modesto water report by ZIP → `/water-check` and `/areas/modesto`; Stockton whole-house filtration → `/services/whole-home-water-filtration` and `/areas/stockton`; Tracy reverse-osmosis installation → `/services/reverse-osmosis` and `/areas/tracy`.
- Live SERP evidence on 2026-12-15 showed the CVPW water-softener page for Modesto installation intent. No connected Search Console or reliable volume source was available, so demand volume and lead outcomes remain unverified.
- The exact-SHA deployment path was restored on 2026-12-15; the remaining city-link commit was selected for production release in the 2026-12-17 sprint.

### Next priority

1. Restore an exact-SHA Vercel deployment path for GitHub `main`.
2. Deploy the current protected source only after rechecking every protected blob.
3. Verify no-price/no-default-selection rules across the homepage, Water Check, financing, partners, and all city pages.
4. Repair CVPW-only Notion/email routing through the separately authorized protected lead workflow.

## Owner directive — no public pricing or pre-populated selections (2026-09-21)

This directive supersedes every older roadmap entry below:

- Do not display package prices, installed prices, comparison prices, or monthly-payment examples anywhere on the public site.
- Do not pre-populate household size, bathroom count, a system tier, or a quote result.
- Show system guidance only after the visitor actively chooses household inputs.
- Financing availability may remain visible without a system price.
- SEO work must not restore removed pricing or default selections.

## Strategy pivot — Free Water Report acquisition engine (2026-08-24)

### What the strategy was

- The site was organized primarily around service pages and city pages for water softeners, whole-home filtration, reverse osmosis, city water, well water, and commercial treatment.
- The Free Water Check was an important feature, but it was one pathway among several.
- Most local pages were designed to answer product-selection or installation questions and then drive a phone call.

### What the strategy is now

- The Free Water Report is the primary organic-acquisition offer and the front door to the site.
- The core promise is: **See your local public water report, likely supplier, relevant findings, recommended system path, installed price, and financing option in about two minutes—free, with no signup and no in-home sales appointment required to view the report.**
- Be precise that this is a plain-language summary of public utility monitoring records, not a laboratory sample from the visitor's tap. Property details and current source verification still control final system fit.
- Give useful report value before requesting contact information. Lead capture belongs after the visitor sees the supplier, report context, system path, household-sizing questions, and price.
- Optimize for homeowners with purchase intent: people searching about hard-water signs, scale, spots, taste or odor, local contaminants, system cost, installed pricing, financing, water softeners, whole-home filtration, and reverse osmosis.
- Use the report to bridge informational search intent into commercial intent without forcing a sales-representative conversation.

### Primary keyword architecture

**Report-discovery intent**
- free water quality report by ZIP code
- water quality by ZIP code
- what is in my tap water
- tap water report
- city water quality report
- contaminants in [city] water
- water hardness by ZIP code
- is [city] tap water safe
- [city] water report
- Consumer Confidence Report explained

**Buyer intent**
- water softener price installed
- water softener installation [city]
- whole-house water filtration system
- whole-house water filter price
- reverse osmosis system installation
- complete home water system
- water treatment system financing
- monthly payments for water filtration
- best water system for hard water
- water softener and reverse osmosis package

**Local launch markets**
- Modesto, Stockton, Tracy, Manteca, Turlock, Sacramento, Elk Grove, and Merced first.
- Expand outward only after the launch-market pages and measurement prove the report-to-lead path.

### Target buyer

- Owner-occupant homeowners, recent homebuyers, families, and property decision-makers in the approved service area.
- Visitors already showing a problem or purchase signal: scale, spotted dishes, dry-feeling water, taste/odor concerns, appliance protection, drinking-water concerns, system replacement, installed-price research, or financing research.
- Prioritize qualified purchase intent over raw traffic, page count, or broad awareness.

### Content and conversion model

1. Searcher lands on a substantial city/report page or directly on /water-check.
2. ZIP lookup identifies the likely public water supplier while asking the homeowner to confirm the provider.
3. The report explains selected recent public monitoring results in plain language, with dates, units, comparisons, and official sources.
4. The system section explains what the proposed components are intended to address and what must still be property-verified; do not claim universal contaminant removal.
5. Household size and bathroom count determine the starting system tier and installed price:
   - Standard installed: $3,495.
   - Standard Plus installed: $3,995.
   - Dual Tank Full installed: $5,495.
   - Three or more bathrooms plus four or more people selects Dual Tank.
6. Show financing availability and the verified financing path after pricing, with lender terms controlling.
7. Offer call, text, or optional lead capture only after the visitor receives useful report and price information.

## Operating principles

- GitHub `main` is the source of truth.
- Vercel project `central-valley-pure-water` is the production host.
- Preserve the approved homepage design while making the report-first path the primary conversion flow and the phone path immediately available.
- Make the Free Water Report the primary organic-acquisition offer and route supporting content into the report-to-system-to-price-to-financing funnel.
- Publish only original pages with distinct search intent and useful local context.
- Use confirmed business facts and qualified claims only.
- Prioritize production reliability and technical SEO before content expansion.

## Current production baseline

- Approved mobile-first homepage restored in GitHub and refocused on the free Water Report as the primary organic entry point.
- Core offer pathways: water softeners, whole-home filtration, reverse osmosis, city-water systems, property-specific well-water treatment, and commercial treatment.
- Primary acquisition path: homepage or city/service content → `/water-check` → supplier confirmation → public-record context → treatment starting point → installed price → financing/call.
- The direct call path to `(510) 725-5120` remains available throughout the funnel.
- LocalBusiness, Service, FAQPage, BreadcrumbList, CollectionPage, and ItemList structured data are present on applicable pages.
- Canonical metadata, Open Graph data, crawlable service navigation, and mobile call actions are present.
- A crawlable service-area hub and substantial city pages are present for Modesto, Stockton, Tracy, Manteca, and Turlock.
- The production runtime error scan was clean on 2026-08-16.
- Source-backed Sacramento, Elk Grove, and Merced pages are live, bringing the area cluster to eight city pages.
- The owner-approved Water Check was restored to GitHub `main` and verified on production on 2026-08-30. `WATER_CHECK_PROTECTED.md`, the full protected route tree, API dependencies, product assets, and the rendered regression test are now mandatory release gates for every SEO sprint.

## Completed

### Sprint 1 — Source recovery and technical SEO foundation

- Restored the approved production source in GitHub.
- Added a crawlable `/robots.txt` route with the canonical sitemap location.
- Added a standards-compliant `/sitemap.xml` route.
- Created this living roadmap to prevent duplicate or disconnected sprint work.
- Audited Vercel project state, deployment history, runtime errors, domain attachment, and GitHub source state.

### Sprint 2 — Production crawlability and canonical alignment

- Published the GitHub `main` artifact to Vercel production.
- Attached `cvpurewater.com` and `www.cvpurewater.com` with `www` as the 200-response primary domain and a permanent apex redirect.
- Published `/robots.txt` and `/sitemap.xml`; both return 200 on the primary domain.
- Aligned canonical metadata, robots host, sitemap URLs, and LocalBusiness URL with `https://www.cvpurewater.com`.
- Removed development-only preview metadata from production.
- Reused the optimized WebP hero for social metadata and removed two redundant 786 KB PNG assets without changing the approved design.
- Verified the homepage phone CTA, TypeScript build, static route generation, production aliases, and runtime health.

### Sprint 3 — Core service cluster

- Launched a crawlable `/services` hub with six distinct core-service pathways.
- Published service pages for water softeners, whole-home filtration, reverse osmosis, city-water systems, private-well treatment, and commercial treatment.
- Published `/call-for-pricing` to explain quote inputs and installation factors without inventing prices or relying on an unconfirmed form destination.
- Added page-specific titles, descriptions, canonicals, Open Graph metadata, visible breadcrumbs, phone CTAs, FAQs, and contextual related-service links.
- Added Service, FAQPage, BreadcrumbList, CollectionPage, and ItemList structured data where the visible content supports it.
- Expanded the XML sitemap from the homepage to nine canonical URLs and connected the homepage cards and footer to the new cluster.
- Preserved the approved homepage design while extending its navigation and conversion paths.
- Verified the full artifact with Vercel's production build, TypeScript checks, and static generation for all 13 framework routes.

### Sprint 4 — Initial city cluster

- Published a regional `/areas` hub with clear service-coverage language and no unsupported local-office claims.
- Published substantial, intent-specific pages for Modesto, Stockton, Tracy, Manteca, and Turlock rather than thin city-name swaps.
- Assigned a distinct primary emphasis to each page: Modesto local softener and RO installation, Stockton whole-home filtration selection, Tracy kitchen RO planning, Manteca complete-home coordination, and Turlock city-versus-well assessment.
- Added page-specific metadata, canonical URLs, Open Graph data, visible breadcrumbs, phone CTAs, FAQs, and WebPage, Service, Place-aware areaServed, FAQPage, and BreadcrumbList structured data.
- Connected the homepage service-area grid to the five live city routes and added the service-area hub to shared service navigation.
- Expanded the XML sitemap from 9 to 15 canonical URLs and added rendered-route tests for the hub and every city page.
- Preserved the approved homepage design and kept the Modesto office as the only published business address.
- Merged the verified city cluster through GitHub PR #1 at commit `fb018c2` and published Vercel production deployment `dpl_374ySvFGHA7FkA5A7prYy2pR6JL6`.
- Verified the homepage, `/areas`, all five city pages, `/robots.txt`, and the 15-URL sitemap on the public canonical domain; the post-deploy runtime error scan was clean.

### Sprint 5 — Sacramento decision page

- Researched current Sacramento intent around water softeners, whole-home filtration, and reverse osmosis, plus competing pages that commonly collapse those categories into universal packages.
- Published a substantial `/areas/sacramento` page centered on provider verification and the softener-versus-filter-versus-kitchen-RO decision.
- Used the City of Sacramento’s 2025 Consumer Confidence Report, published June 1, 2026, for current local context; linked the official report visibly and stated that City-supplied water meets applicable standards.
- Added a reusable optional official-sources section to city pages, while keeping unsupported contaminant, health, savings, certification, warranty, and pricing claims out of the page.
- Linked Sacramento from the homepage, included it in the service-area hub and structured data, expanded the sitemap to 16 canonical URLs, and added rendered-route coverage.

### Sprint 6 — Elk Grove installation and replacement page

- Researched current Elk Grove intent around water softener installation and replacement, whole-home filtration, and reverse osmosis.
- Identified a result-page gap: prominent local pages lean on universal packages, free-testing offers, broad health language, and removal claims, while practical replacement and reuse decisions receive less attention.
- Published `/areas/elk-grove` around a distinct first-install-versus-replacement path, including existing loop, bypass, drainage, power, clearance, removal, and future-service considerations.
- Linked official Elk Grove Water District and Sacramento County Water Agency reporting resources and directed readers to confirm the provider on the current bill.
- Added page-specific metadata, canonical, visible breadcrumbs, phone CTAs, FAQs, supported structured data, service links, reciprocal Sacramento linking, homepage access, sitemap coverage, and rendered-route tests.
- Expanded the XML sitemap from 16 to 17 canonical URLs without adding unsupported provider, contaminant, health, savings, warranty, certification, review, or pricing claims.

### Sprint 7 — Free California Water Report

- Built and published an original, no-signup `/water-check` experience for California ZIP codes.
- Added a homepage hero pathway, substantial homepage ZIP launcher, desktop navigation, mobile navigation, footer link, canonical metadata, sitemap coverage, and rendered-route tests.
- Matched Census ZIP Code Tabulation Area geometry to California State Water Board public water-system service boundaries and prioritized systems containing the ZIP representative center.
- Added postal-point fallback for ZIPs without a Census boundary and a separate private-well path that remains available even when public systems overlap the ZIP.
- Added a selected-system water quality report that resolves the official California Drinking Water Watch record, reviews representative treated, distribution, blend, or source sampling points, summarizes recent laboratory results, displays listed MCL comparisons, and labels source-water context separately.
- Required users to confirm the provider and PWSID on the current water bill because ZIP boundaries and water-service boundaries do not align exactly.
- Added an evidence-based best-fit system path from detected analytes and hard-water indicators while requiring provider confirmation, current utility review, model-specific certified performance, and property installation verification.
- Added the confirmed `$3,495` complete-home offer, Hearth financing qualification, standard-installation scope, and all required exclusions.
- Added privacy-minimized funnel events for starts, successful lookups, errors, system selection, recommendation views, and calls. Analytics receives only the first three ZIP digits.
- Kept query-string lookups canonical to `/water-check`; no thin indexable ZIP pages are created.
- Documented the separate ETL/cache required for a trustworthy analyte-by-analyte report from California's very large official laboratory-result files. EWG data is not scraped or reused.
- Published the report flow with provider-confirmation, public-record limitations, installed pricing, financing, and direct-call paths. Connected measurement remains outstanding.

### Sprint 8 — Homepage report-first conversion and crawl-path upgrade

- Repositioned the homepage from a call-first product pitch to the free Water Report as the primary organic-acquisition offer without changing the approved visual system.
- Rewrote the homepage title, description, social metadata, top bar, hero, trust strip, problem bridge, system section, three-step process, quote band, and FAQs around the distinct report-discovery and installed-price intents.
- Made the visitor promise explicit: enter a California ZIP, see the likely supplier and relevant public-record context, then see the treatment starting point, confirmed installed prices, and financing path—free, with no signup or sales-representative conversation required before receiving value.
- Preserved the critical limitations: the report is not a tap-specific laboratory test; provider confirmation, current source review, property details, and model-specific performance control the final recommendation.
- Added visible confirmed package prices—Standard `$3,495`, Standard Plus `$3,995`, and Dual Tank Full `$5,495`—with final-scope language and lender-controlled financing terms.
- Changed the dominant homepage CTAs to `/water-check` while preserving a prominent click-to-call path to `(510) 725-5120`.
- Repaired the missing homepage link to the live Merced page, completing the crawl path to all eight approved launch markets.
- Expanded rendered HTML coverage for the report-first homepage copy, all three confirmed prices, and Merced internal linking.
- Cleared the existing React hook lint failures in Water Check state hydration and report fetching without changing the visitor-facing logic.
- Proved the dependency lock with a clean `npm ci --include=dev`, then passed the production build, artifact validation, full lint, and all rendered/API tests.

### Sprint 9 — No-signup installed-price and household-sizing repair

- Repaired the primary `/water-check` conversion path so all three owner-confirmed installed prices are visible before any contact fields: Standard `$3,495`, Standard Plus `$3,995`, and Dual Tank Full `$5,495`.
- Replaced the hidden “Personalized” Plus and Dual pricing states with the confirmed installed prices and removed the unsupported crossed-out comparison price.
- Separated the two required sizing inputs—bathrooms and people in the home—from the optional name, phone, address, and email fields, preserving the report-first, no-signup promise.
- Enforced the confirmed sizing rule in the price reveal: three or more bathrooms plus four or more people selects Dual Tank Full at `$5,495`.
- Added the financing path directly beside the sized installed price, kept the click-to-call route to `(510) 725-5120`, and moved the prefilled text request into a clearly optional disclosure after price.
- Added a dedicated `water_price_view` measurement event carrying the selected tier, displayed installed price, household size, bathroom count, and privacy-safe provider identifier.
- Updated the visible Water Check explanation, FAQ, and comparison panel so the three prices and sizing rule are consistent across the page.
- Validated the dependency lock with `npm ci --include=dev`, then passed lint, production build, artifact validation, all rendered/API tests, and exact-price rendered checks.
- Added a build-time decoder for connector-safe binary asset uploads so the authenticated Vercel deployment path can reconstruct the exact tracked font and image bytes before compiling, without storing duplicate encoded assets in GitHub.
- Confirmed the City of Modesto has published its official 2025 Consumer Confidence Report for Modesto System `5010010`; retained that primary source for the next report-led Modesto page sprint rather than publishing unsupported local claims.

### Sprint 10 — Report-led Modesto acquisition page

- Rebuilt `/areas/modesto` around the connected “Modesto water report” and installed-price intent while retaining distinct local installation value.
- Used the City of Modesto’s official 2025 Consumer Confidence Report for System `5010010`, including its approximately 40% groundwater/60% surface-water supply mix, 199 ppm average hardness and 33–388 ppm utility-wide range, and City compliance statement.
- Kept every local fact in utility-wide context, asked visitors to confirm the provider and PWSID on the current bill, and stated prominently that public monitoring records are not a laboratory test of the visitor’s tap.
- Added a dated report snapshot, visible official sources, supported FAQ content and schema, and clear limitations around property conditions, source blending, model-specific performance, and universal removal claims.
- Routed the hero, report summary, and main conversion band directly into `/water-check?zip=95351`, where the visitor can continue to supplier confirmation, household/bathroom sizing, all three installed prices, financing, call, text, and optional contact.
- Updated the service-area hub from stale five-city language to the eight approved launch markets and made the free Water Report its primary CTA.
- Repaired the broken homepage and area-hub route to `/areas/merced` by adding a substantial, distinct Merced page tied to the City’s official Reporting Year 2025 Consumer Confidence Report page, provider confirmation, home-system planning, installed pricing, and financing.
- Updated area sitemap modification dates and expanded rendered coverage to Merced plus Modesto-specific source, pricing, disclaimer, schema, financing, and internal-link checks.

### Sprint 11 — Provider-first Stockton report page

- Rebuilt `/areas/stockton` around the distinct “Stockton water report” and “water hardness by ZIP” intent without changing the protected Water Check.
- Used the City of Stockton’s current water-quality page and official address/provider lookup to explain why Stockton does not have one provider or annual report that applies to every address.
- Added a bounded 2025 California Water Service Stockton District snapshot: 23,926 tests on 3,432 samples for 237 constituents; local groundwater plus purchased Stockton East Water District water; a statement that applicable primary and secondary standards were met; and source-specific hardness context of 22–290 ppm with a 150 ppm groundwater average versus 38.9 ppm for purchased surface water.
- Kept every Cal Water fact expressly limited to that provider and report, required bill/PWSID confirmation, and stated that public utility records are not a laboratory test of an individual faucet.
- Routed Stockton report discovery into `/water-check?zip=95205`, household and bathroom sizing, Standard `$3,495`, Standard Plus `$3,995`, Dual Tank Full `$5,495`, financing, call, text, and optional contact.
- Removed hard-coded “Modesto” labels from the shared report-city template, added per-page `dateModified` schema, refreshed sitemap dates, and added Stockton rendered-route regression coverage.

### Sprint 12 — Source-specific Tracy water report page

- Rebuilt `/areas/tracy` around the connected “Tracy water report,” “water hardness by ZIP,” installed-price, and kitchen-RO-versus-whole-home-hardness intents without changing the protected Water Check.
- Used the City of Tracy’s official 2025 Water Quality Report, created May 29, 2026, and the City’s current Water Quality & Supply index as the controlling primary sources.
- Added the City’s reported 2025 supply mix: approximately 39% Delta-Mendota Canal, 56% Stanislaus River, 5% groundwater, and 0.15% aquifer-storage supply.
- Added source-specific hardness context from the report’s secondary-standards table: 31.0 mg/L for South San Joaquin Irrigation District treated surface water and a 264 mg/L well-water average with a 58–390 mg/L well range.
- Kept the City’s compliance statement separate from hardness and equipment selection, expressly stating that public monitoring records are not a laboratory test of an individual faucet and do not establish one universal system for every Tracy home.
- Routed Tracy into `/water-check?zip=95376`, supplier confirmation, household and bathroom sizing, Standard `$3,495`, Standard Plus `$3,995`, Dual Tank Full `$5,495`, financing, call, text, and optional contact.
- Refreshed area sitemap dates and added Tracy-specific rendered regression coverage for metadata, official facts, limitations, pricing, schema, report links, and financing.

### Sprint 13 — Provider-first Manteca water report page

- Rebuilt `/areas/manteca` around “Manteca water report,” provider confirmation, complete-home sizing, installed-price, and financing intent without changing any protected Water Check file.
- Used California Drinking Water Watch’s active record for Manteca, City of (`CA3910005`) together with the City’s current Utilities Department and Water System pages as the controlling official sources.
- Added the City’s current approximate 50% groundwater/50% purchased surface-water overview and its published context of 17 groundwater wells and approximately 330 miles of distribution pipeline.
- Deliberately avoided inventing one Manteca-wide hardness or contaminant value because the public system uses multiple groundwater facilities plus purchased treated surface water and the current source pages do not support one address-level number.
- Stated that the public-record summary is not a laboratory test of an individual tap and that provider confirmation, current source review, property conditions, household sizing, installation conditions, and model-specific performance still control the final recommendation.
- Routed Manteca into `/water-check?zip=95337`, household and bathroom sizing, Standard `$3,495`, Standard Plus `$3,995`, Dual Tank Full `$5,495`, financing, call, text, and optional contact.
- Added Manteca-specific rendered regression coverage for metadata, PWSID, source context, limitations, pricing, schema, official links, ZIP handoff, and financing.

### Sprint 14 — Source-aware Turlock city-versus-well report page

- Rebuilt `/areas/turlock` around “Turlock water report,” provider confirmation, municipal-versus-private-well intent, installed-price, and financing intent without changing any protected Water Check file.
- Used California Drinking Water Watch’s active record for Turlock, City of (`CA5010019`), the current State facilities listing, the State 2025 CCR status page, and the City’s annual-report index as the controlling official sources.
- Added the current State system context: purchased treated surface water from the Stanislaus Regional Water Authority plus 14 active City well facilities.
- Kept the municipal and private-well paths separate and repeated the State’s caution that source monitoring may not represent water served because sources can be unused, treated, or blended.
- Did not invent a 2025 monitoring summary because the current State CCR index marks Turlock’s 2025 report and certification as not available; visitors are directed to confirm the latest report with the provider.
- Stated that the public-record summary is not a laboratory test of an individual tap and that provider confirmation, current source review, property evidence, household sizing, installation conditions, and model-specific performance still control the final recommendation.
- Routed Turlock into `/water-check?zip=95380`, household and bathroom sizing, Standard `$3,495`, Standard Plus `$3,995`, Dual Tank Full `$5,495`, financing, call, text, and optional contact.
- Added Turlock-specific rendered regression coverage for metadata, PWSID, source context, city-versus-well separation, limitations, pricing, schema, official links, ZIP handoff, and financing.

### Sprint 15 — Provider-first Sacramento report and financing crawl path

- Rebuilt `/areas/sacramento` around the connected “Sacramento water report,” “water quality by ZIP,” “water softener installation cost,” installed-price, and financing intents without changing any protected Water Check file.
- Used the City of Sacramento’s current 2025 Consumer Confidence Report, California Drinking Water Watch’s active record for City of Sacramento Main (`CA3410020`), and the City’s official water-purveyor map as the controlling sources.
- Added the City’s approximate 80% river-water/20% groundwater supply context and its 2023–2025 system-average hardness of 83 mg/L, or 4.9 grains per gallon, while showing the reported source variation instead of presenting one address-level number.
- Explained that Sacramento has multiple water purveyors, required current bill/PWSID confirmation, and kept the City’s compliance statement separate from equipment selection and address-specific conclusions.
- Stated that the public-record summary is not a laboratory test of an individual tap and that provider confirmation, current source review, property conditions, household sizing, installation conditions, and model-specific performance still control the final recommendation.
- Routed Sacramento into `/water-check?zip=95814`, household and bathroom sizing, Standard `$3,495`, Standard Plus `$3,995`, Dual Tank Full `$5,495`, financing, call, text, and optional contact.
- Added a crawlable Financing link to the shared desktop navigation, mobile navigation, and footer used by every service-area and service page.
- Added Sacramento-specific rendered coverage plus a financing-link assertion across the full eight-city route set.

### Sprint 16 — Two-provider Elk Grove report and replacement path

- Rebuilt `/areas/elk-grove` around the connected “Elk Grove water report,” “water quality by ZIP,” provider-confirmation, installed-price, replacement-installation, and financing intents without changing any protected Water Check file.
- Used Elk Grove Water District’s current report index, California Drinking Water Watch records for Elk Grove Water District (`CA3410008`) and SCWA - Laguna/Vineyard (`CA3410029`), Sacramento County Water Agency’s 2025 Central and South Service Area report, and the County’s provider lookup as the controlling sources.
- Explained that Sacramento County lists more than 20 individual water purveyors and requires address or parcel lookup, preventing one provider or hardness value from being assigned to every Elk Grove address.
- Added Elk Grove Water District’s active-system context and current 2025 report availability while avoiding unsupported District-wide hardness claims.
- Added SCWA’s provider-specific 2025 source mix of approximately 65% surface water and 35% groundwater plus its 2022–2025 weighted hardness averages of 55 ppm for surface water and 44 ppm for groundwater, with clear warnings that these figures do not apply automatically to Elk Grove Water District or an individual tap.
- Preserved the useful existing-system replacement path by retaining loop, bypass, drainage, power, clearance, and equipment-condition checks in the buyer guidance.
- Stated that public records are not a laboratory test of an individual tap and that provider confirmation, current source review, property conditions, household sizing, installation conditions, existing-equipment condition, and model-specific performance still control the final recommendation.
- Routed Elk Grove into `/water-check?zip=95624`, household and bathroom sizing, Standard `$3,495`, Standard Plus `$3,995`, Dual Tank Full `$5,495`, financing, call, text, and optional contact.
- Added Elk Grove-specific rendered coverage for metadata, both PWSIDs, provider count, source mix, hardness context, limitations, replacement guidance, pricing, schema, official links, ZIP handoff, and financing.

## Current blockers

- Vercel project metadata does not yet show native Git-triggered deployments from GitHub `main`; the automation currently deploys the exact repository artifact through the authenticated Vercel connection.
- The GoHighLevel form destination and required fields are not confirmed, so the quote form remains deferred.
- Google Search Console, Google Analytics 4, call tracking, and Google Business Profile insights are not connected, so verified impressions, clicks, sessions, calls, and leads cannot yet be reported.
- Broader and faster detected-analyte coverage will require a first-party ingestion, normalization, and cache layer over official California laboratory-result data; direct request-time parsing would be too slow and could misrepresent raw-source detections.

## Next sprint

### Measure and extend the report-led local cluster

1. Connect or confirm Google Search Console and GA4/GTM so report impressions, organic clicks, report completions, price views, financing clicks, calls, optional contacts, and qualified leads can be reported rather than inferred.
2. Review initial Modesto indexation and engagement evidence before repeating the pattern; do not create mass-generated ZIP or city pages.
3. Review Modesto, Stockton, Tracy, Manteca, Turlock, Sacramento, and Elk Grove indexation and engagement evidence before repeating the report-page pattern. If current official research supports distinct value, evaluate Merced next for a deeper provider-first report upgrade without losing its useful new-versus-replacement planning intent.
4. Keep the Water Report as the organic front door and use service pages only as supporting decision content.

### Daily sprint priority order

1. Repair any production, report-data, indexing, or conversion problem.
2. Improve the primary Water Report landing and result experience.
3. Publish or strengthen one high-value launch-market report page.
4. Publish or strengthen one purchase-intent page tied directly to report results.
5. Improve internal linking, schema, page titles/descriptions, or measurement.
6. Update this roadmap with completed work, verified results, blockers, and the next non-duplicate priority.

## Prioritized content backlog

### Report-led acquisition cluster

1. Free Water Report by ZIP — primary hub
2. Modesto water report — report-first local landing
3. Stockton water report
4. Tracy water report
5. Manteca water report
6. Turlock water report
7. Sacramento water report
8. Elk Grove water report
9. Merced water report
10. How ZIP codes and water-system boundaries differ
11. How to identify your water supplier and PWSID
12. How to read a Consumer Confidence Report
13. Public utility report versus an in-home laboratory test

### Purchase-intent cluster

1. Water softener installed price
2. Whole-house filtration installed price
3. Reverse-osmosis system installation
4. Complete-home water system packages
5. Standard versus Standard Plus versus Dual Tank
6. Water-system sizing by household and bathrooms
7. Water-treatment financing and monthly-payment options
8. Water-softener replacement and installation planning
9. City water versus private-well treatment path
10. Water-treatment buying guide

### Buyer-problem cluster

1. Hard-water signs, scale, and spotted dishes
2. Chlorine taste and odor questions
3. Drinking-water and kitchen RO questions
4. Appliance and fixture protection
5. Existing-system replacement
6. New-home water-system planning
7. System maintenance and filter replacement

### Existing service cluster — conversion support

1. Water softeners
2. Whole-home water filtration
3. Reverse osmosis drinking water systems
4. City water systems
5. Well water treatment
6. Commercial water treatment
7. Call for pricing

### Supporting local expansion

- Riverbank
- Oakdale
- Ceres
- Salida
- Ripon
- Lathrop
- Lodi
- Atwater
- Los Banos
- Patterson
- Newman

### Future expansion after launch-market evidence

- Fresno
- Clovis
- Madera
- Visalia
- Hanford
- Tulare



### Core service cluster

1. Water softeners
2. Whole-home water filtration
3. Reverse osmosis drinking water systems
4. City water systems
5. Well water treatment
6. Commercial water treatment
7. Call for pricing

### Initial city cluster

1. Modesto — published
2. Stockton — published
3. Tracy — published
4. Manteca — published
5. Turlock — published
6. Sacramento — published
7. Elk Grove — published
8. Merced — published

### Supporting local expansion

- Riverbank
- Oakdale
- Ceres
- Salida
- Ripon
- Lathrop
- Lodi
- Atwater
- Los Banos
- Patterson
- Newman

### Future expansion after launch-market evidence

- Fresno
- Clovis
- Madera
- Visalia
- Hanford
- Tulare

### Educational and problem clusters

- Free California water check by ZIP
- How ZIP codes and public water-system boundaries differ
- How to find a PWSID and read a Consumer Confidence Report
- What EPA violation records do and do not establish
- Hard water signs and scale buildup
- Water softener sizing and ownership guidance
- Reverse osmosis maintenance
- City water versus private-well treatment
- Well water assessment and treatment planning
- System maintenance and filter replacement
- Water treatment buying guides

## Internal-linking plan

- Make /water-check the primary next step from homepage, city, service, pricing, financing, and educational content.
- Report-led city pages link directly into the ZIP lookup and explain what the visitor receives before any signup.
- Report results link to the relevant system explanation, installed-price path, financing page, and call/text action.
- Core service pages support the report funnel with product-specific answers rather than competing with it as isolated destinations.
- Educational resources link to the Water Report plus the single most relevant service or pricing page.
- Use descriptive anchors such as “free Modesto water report,” “check water quality by ZIP,” and “see installed system pricing,” without keyword stuffing.
- Keep breadcrumbs and BreadcrumbList schema consistent across report, city, service, pricing, and resource clusters.

## Schema plan

- Retain one accurate LocalBusiness entity on the homepage.
- Add Service schema to core service pages.
- Add BreadcrumbList to nested service, city, and resource pages.
- Add FAQPage only where the visible page contains genuine, page-specific FAQs.
- Do not add aggregate ratings, certifications, prices, or claims without verified source data.

## Measurement backlog

- Connect Google Search Console.
- Connect Google Analytics 4.
- Connect Bing Webmaster Tools.
- Connect Google Business Profile insights.
- Confirm GoHighLevel form destination and conversion events.
- Establish qualified-call and qualified-form-lead reporting before A/B testing.
- Track `water_check_start`, `water_check_success`, and `water_check_error`.
- Track `water_system_select`, private-well selections, and `water_recommendation_view`.
- Track `water_check_call` and the checker-assisted qualified-call rate.
- Monitor API latency, source-unavailable rate, and successful-lookup rate.
- Report only aggregate ZIP-prefix data; do not store unnecessary full-ZIP analytics.
- Add a permanent Free Water Report QA and performance section to the daily SEO report.
- Track water_price_view, financing clicks, optional lead submissions, and report-assisted qualified leads.
- Segment performance by launch city and aggregate ZIP prefix without storing unnecessary personal data.

## Lessons learned

- Source recovery alone does not create a durable deployment workflow; Git integration, production branch, custom-domain attachment, and live verification must all be confirmed.
- Technical crawlability must precede city-page expansion.
- Current public search visibility is too limited to justify a high-volume local page sprint without first fixing production ownership and measurement.
- Current service-result pages emphasize installation and product categories; the durable opportunity is clearer decision support that separates hardness, whole-home filtration, drinking water, city water, and private-well needs.
- Private-well search results frequently make broad treatment claims. Publishing an assessment-first page tied to current property information protects accuracy and creates a stronger trust signal.
- A phone-first pricing page can improve conversion clarity now, while the unconfirmed GoHighLevel destination remains a legitimate blocker for form submission.
- A city cluster is more defensible when each page owns a distinct household decision and links to the relevant service path; repeating one generic template across every city would create weak local value and cannibalization risk.
- ZIP codes are a useful entry point but are not authoritative utility boundaries; asking the homeowner to confirm the provider and PWSID is a trust and data-quality requirement.
- Public monitoring data needs sampling-point, treatment, blending, unit, qualifier, and date context before it can support analyte-level conclusions or product-specific claims.
