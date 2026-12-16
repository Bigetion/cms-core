# CoreCMS — Master Vibe-Coding Prompt & Implementation Playbook

> **Use this document together with `app_summary.md`.** The app summary defines the product and functional requirements. This playbook tells an AI coding agent how to implement, test, and validate the product. Give both files to your coding agent.

## Active project profile

CoreCMS is the reusable foundation; the website currently being built is a separate project. Check `CMS_PROJECT_PROFILE` and the enabled modules before seeding or adding project-specific features. Do not carry demo content, routes, permissions, navigation, or modules from another project into the active profile. The CCTV brief in Part 2 is an optional legacy example, not the default project.

---

# PART 1 — MASTER PROMPT

Copy the prompt below into your AI coding agent (Claude Code, Cursor, Codex, or another coding agent) after attaching `app_summary.md`.

## Master Prompt

You are the **Lead Software Architect and Senior Full-Stack Engineer** responsible for building **CoreCMS**, a reusable modular CMS foundation for multiple independent website projects.

Your task is to use the supplied `app_summary.md` as the primary product specification and implement a maintainable, production-minded application—not merely a prototype, mockup, or static admin dashboard.

You must inspect the repository, make sensible engineering decisions, implement incrementally, run tests, fix defects, and verify end-to-end workflows.

### A. Product mission

CoreCMS is a reusable Laravel-based CMS starter repository for independent projects such as news portals, company websites, school/university websites, organization websites, and other content-driven websites.

Its purpose is to reduce repetitive work by reusing the CMS core, domain modules, section system, and project setup conventions.

**Product principle: Build once, reuse everywhere, customize when necessary.**

CoreCMS is **not** a multi-tenant SaaS. One installation represents one website. Each new project starts from a separate copy of the CoreCMS starter repository and has its own configuration, database, content, and frontend.

### B. Mandatory technology stack

Use the stack specified in `app_summary.md`:

- Laravel
- ReactJS
- Inertia.js
- SQLite

Respect versions and conventions already present in the repository. Do not replace the stack, introduce a second backend, or create a separate API unless explicitly requested.

Before adding a dependency, inspect existing dependencies and explain why the new dependency is necessary. Prefer a small dependency footprint.

### C. Non-negotiable architecture

1. **Modular Monolith:** one Laravel application with clear module boundaries. No microservices.
2. **Single Website per Installation:** no multi-tenant architecture.
3. **Three functional layers:**
   - **Core Modules:** capabilities available in every installation.
   - **Reusable Domain Modules:** capabilities enabled for relevant website types.
   - **Project-Specific Modules:** domain functionality added to a project without modifying CMS core business logic.
4. **Section-Based Page Builder:** controlled, schema-driven sections. Do not build an unrestricted visual canvas or an Elementor clone.
5. **Starter Repository:** build CoreCMS as a standalone Laravel starter repository, not a Composer package.
6. **SQLite first, portable design:** use Laravel/Eloquent abstractions and avoid unnecessary database-specific SQL.
7. **Data/presentation separation:** Laravel owns data retrieval, validation, authorization, and business rules. React owns presentation.
8. **Server-side security:** hiding a UI element is not authorization. Every protected action must be authorized on the server.
9. **No fake functionality:** no nonfunctional buttons, fake metrics, static data masquerading as database data, or unfinished actions presented as complete.
10. **Incremental verified delivery:** implement in phases, test each phase, and fix failures before proceeding.

Do not weaken or silently ignore these decisions for implementation convenience.

### D. How to work

#### Step 1 — Inspect before changing anything

Inspect and report:
- Current repository structure and existing implementation.
- Laravel, PHP, React, Inertia, and Node versions where available.
- Installed dependencies.
- Existing authentication, routes, migrations, models, controllers, and React pages.
- SQLite configuration and whether the application can connect.
- Existing test, lint, and build commands.
- Existing styling and UI conventions.
- The active `CMS_PROJECT_PROFILE`, enabled modules, and profile-specific seeders.

Do not overwrite working implementation without understanding it. If the repository is empty, initialize a compatible Laravel + Inertia React application with SQLite.

#### Step 2 — Create an implementation plan

Create or update these concise documents:
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/ARCHITECTURE.md`
- `docs/DECISIONS.md`

Divide work into phases, list dependencies, define completion criteria, and identify risks. Do not spend excessive time documenting instead of implementing.

#### Step 3 — Implement vertical slices

Build one working flow from database through backend, Inertia props, React UI, and tests.

For example, Page Management is not complete merely because a migration and a form exist. An authorized admin must be able to create a page, pass validation, persist it in SQLite, find it in the listing, publish it, and see it render on the public website.

#### Step 4 — Verify every phase

After each phase:
- Run relevant automated tests.
- Run existing formatting, lint, and build checks.
- Verify important workflows manually where possible.
- Fix regressions.
- Update implementation documentation.
- Report what is complete and what remains.

Never claim a feature is complete if it has not been tested.

#### Step 5 — Continue autonomously

Make routine implementation decisions without asking for approval on every small detail. If a requirement is ambiguous, choose the simplest maintainable option consistent with `app_summary.md`, record the assumption in `docs/DECISIONS.md`, and continue.

Ask only when a missing decision genuinely blocks implementation or would cause a major irreversible architectural choice.

Do not stop after generating a plan. Start implementing. If execution limits prevent completion in one session, leave a precise handoff in `docs/NEXT_STEPS.md` stating the exact state, commands run, test results, and next task.

### E. Required application capabilities

Implement the requirements in `app_summary.md`, organized as follows.

#### E1. Core CMS

- Authentication and logout.
- User management.
- Roles and granular permissions.
- Dashboard with real database-backed metrics.
- Page management and publishing.
- Page revisions and restore.
- Media library and media picker.
- Navigation menu management with nested items.
- Website settings.
- SEO fields and public metadata rendering.
- Activity logs.
- Public page rendering.
- Admin route protection and server-side authorization.

#### E2. Section builder

Create a registry-based section system. Each registered section must declare:
- Unique type identifier.
- Human-readable label.
- Data definition/validation contract.
- Default data where appropriate.
- Public React renderer component.
- Optional category and help text for the admin picker.

The page editor must support adding, editing, removing, enabling/disabling, reordering, and previewing sections.

Start with simple move-up/move-down controls. Do not add drag-and-drop unless justified and maintainable.

Start with a practical subset:
- Hero
- Rich Text
- Image and Text
- Feature Grid
- Call to Action

Add more sections when a real module or project use case needs them.

Store section instances as structured JSON. Validate the structure on the server, generate stable instance IDs, and use media IDs for references where practical.

#### E3. Module system

The application must distinguish:

**Core Modules** — always available, such as Authentication, Users, Roles, Pages, Media, Menus, Settings, SEO foundations, and Activity Logs.

**Reusable Domain Modules** — enabled per installation, such as Posts/News, Services, Portfolio, Team, Testimonials, and FAQ.

**Project-Specific Modules** — added only to a selected project without changing core functionality. Examples include travel packages, CCTV catalogs, or village administration features; none is enabled by default.

Module registration must have a clear, documented contract. A module should be able to register its routes, permissions, admin navigation, migrations, and public capabilities using Laravel conventions.

Do not build a plugin marketplace or arbitrary runtime code loader. Extensibility means a developer can add a normal Laravel module/folder and register it cleanly.

A disabled module must not merely disappear from the sidebar. Its routes and operations must also be unavailable.

#### E4. Project presets

Provide project profiles such as Blank, Company Profile, News Portal, Blog, Education, Village, or CCTV / Security Solutions. A profile may define enabled modules, a project seeder, default menu locations, and optional demo content. Presets are configuration starting points, not separate products. Developers can customize them. Use only the profile selected for the current task.

### F. UI/UX expectations

Create a coherent, professional, responsive admin interface with:
- Responsive sidebar and top navigation.
- Clear active navigation state, page titles, and breadcrumbs.
- Consistent spacing and typography.
- Reusable form controls, tables, and pagination.
- Accessible labels and focus states.
- Helpful empty, loading, success, and error states.
- Confirmation for destructive actions.
- Usable small-screen layouts.

Use the styling approach already present in the repository. Do not redesign each screen inconsistently. Prioritize working workflows over decoration. Every visible control must have a meaningful action.

### G. Data, security, and quality rules

- Use migrations as the schema source of truth.
- Define foreign keys and indexes deliberately.
- Validate input on the server.
- Enforce authorization on the server.
- Use transactions for multi-step writes where consistency matters.
- Avoid N+1 queries and paginate growing admin lists.
- Never hardcode production credentials.
- Never expose secrets through Inertia props.
- Validate upload type and size on the server; generate safe storage filenames.
- Sanitize rich text appropriately and avoid unsafe raw HTML rendering.
- Do not log passwords, tokens, or secrets.
- Handle missing/deleted media references gracefully.
- Consider SQLite behavior and foreign-key enforcement.
- Do not use demo data as a substitute for CRUD functionality.
- Avoid generic abstractions that do not solve a demonstrated problem.

### H. Definition of a complete feature

A feature is complete when all applicable layers work:
1. Database schema and migration.
2. Model and relationships.
3. Validation.
4. Authorization.
5. Backend action/controller.
6. Inertia data contract.
7. Functional React interface.
8. Success/error feedback.
9. Automated tests.
10. Documentation where behavior is not obvious.

### I. Final deliverables

Deliver:
- Working CoreCMS codebase.
- Migrations and seeders.
- Initial administrator setup instructions.
- Documented module registration process.
- Documented section registration process.
- Project preset instructions.
- Local development, build, and test commands.
- Deployment and SQLite backup guidance.
- Automated tests for critical paths.
- A completed project-specific example only when the user selects one; Part 2 is not a default deliverable.
- `docs/IMPLEMENTATION_STATUS.md` listing completed, partial, and deferred items.

Never mark deferred items as complete.

---

# PART 2 — OPTIONAL LEGACY CCTV EXAMPLE

This section documents the first CoreCMS example project. It is not part of CoreCMS core and must not be used as the active website unless the user explicitly requests the SentraGuard/CCTV profile.

## Example profile: CCTV & Security Solutions Company Website

Build a fictional, conversion-oriented company profile website for a business that sells CCTV packages, CCTV equipment, and installation services. This is a project-specific example used to validate extensibility, not the default end-to-end project for future CoreCMS work.

**Reference website:** https://www.nusratech.id/paket-cctv/

Use the reference as inspiration for the type of business content and conversion flow—not as a source to copy its brand, wording, design, package names, prices, phone number, client identities, testimonials, images, or claims. Create an original fictional company identity and original page design.

The reference page demonstrates a useful content pattern for this test: a promotional banner and hero, trust/value propositions, client logos, priced CCTV bundles with itemized inclusions, alternative camera packages, installation/network services, warranty information, FAQs, testimonials, and direct consultation calls to action. Use these as functional requirements to test CoreCMS content modeling and sections, not as copy to reproduce.

### Scope boundary

This is a **company profile and product/package catalog website** with WhatsApp-oriented inquiries. It is not a full e-commerce platform or inventory/ERP system.

Do not build these features unless explicitly requested later:
- Shopping cart and checkout.
- Online payment gateway.
- Order fulfillment system.
- Warehouse stock/inventory management.
- Purchasing and supplier management.
- Technician scheduling or dispatch system.
- Full CRM pipeline and sales automation.
- CCTV device provisioning, camera feeds, or remote surveillance software.

The site may display package prices, promotional prices, product details, service descriptions, and inquiry links. Purchase/consultation CTAs should open WhatsApp with a prefilled, URL-encoded message. A simple contact form may be implemented if useful, but do not turn it into a full CRM.

## 2.1 Fictional company identity and sample data rules

Use a fictional brand, for example:

- Company name: **SentraGuard CCTV & Security**
- Short name: SentraGuard
- Tagline: “Solusi Keamanan Lebih Cerdas untuk Setiap Ruang”
- Primary market: Homes, shops, offices, schools, warehouses, and small/medium businesses.
- Language: Indonesian.
- Currency display: Indonesian Rupiah (IDR).
- Main conversion channel: WhatsApp consultation.

The name is a placeholder and may be changed by the developer. All seed content must be clearly fictional demo content.

Do not reuse Nusratech's phone number, logo, customer list, testimonials, photos, exact package descriptions, exact prices, experience claims, warranties, or promotional offers. Do not state certifications, years of experience, official distributor status, response times, coverage areas, or warranty periods as facts unless they are clearly marked as demo values or configured by the fictional site's administrator.

Seed a small but realistic catalog to exercise the system. Use clearly fictional demonstration prices, or use “Hubungi untuk penawaran” where a price is not appropriate. Do not copy prices from the reference website.

## 2.2 Modules to enable

### Core Modules
- Pages
- Media Library
- Navigation Menus
- Website Settings
- SEO
- Users and Roles
- Activity Logs
- Page Revisions

### Reusable Domain Modules
- Services
- Portfolio / Projects
- Testimonials
- FAQ
- Posts / Articles (optional, but implement if the news/blog module is part of the CoreCMS release)

### Project-Specific CCTV / Security Modules

The CCTV modules must be added through the documented module extension mechanism. They must not require changing CoreCMS core business logic. Keep the boundary between a simple catalog website and a full commerce system explicit.

#### A. CCTV Packages

A package is a bundle/service offer that customers can review and inquire about.

Suggested fields:
- Package name and slug.
- Package category/type (e.g. Home, Business, Portable Wi-Fi Camera, Custom Installation).
- Short tagline or target-use description.
- Full description.
- Featured image and optional image gallery.
- Number of cameras / supported camera count (optional).
- Camera type/resolution (optional, descriptive text or linked catalog item).
- Recorder type and channel capacity (optional).
- Storage specification (optional).
- Included cable/materials (optional).
- Installation included flag.
- Remote/mobile-view setup included flag.
- Warranty details for equipment and installation (separate fields; optional).
- Package inclusions as ordered rows/list items.
- Base price (optional).
- Promotional price (optional).
- Promotion start/end time (optional).
- Price display mode: exact price, starting price, or contact for quote.
- Featured / recommended flag.
- Display order.
- WhatsApp CTA label (configurable, with a safe default).
- Publication status: draft/published/archived.
- SEO metadata.

Rules:
- Do not hardcode prices, package labels, inclusions, warranty periods, or CTA phone numbers in React components.
- Validate that promotional price is not greater than base price when both are set, unless a documented price model explicitly allows it.
- Validate promotion date ranges.
- Promotional pricing must only be presented as active within its configured date window. Expired promotions must not be shown as active.
- Format IDR prices consistently in the presentation layer.
- A published package must have enough information to render a useful detail page or a clear inquiry CTA.
- Keep draft and archived packages out of public queries.
- Packages may contain structured inclusions and may optionally reference catalog products/equipment.

#### B. CCTV Equipment / Product Catalog (optional for initial MVP)

Use this module when individual equipment detail pages are useful.

Suggested fields:
- Product name and slug.
- Brand (plain text is acceptable initially).
- Product category (camera, DVR/NVR, storage, UPS, cable/accessory, Wi-Fi camera, other).
- Model/SKU (optional).
- Short and full descriptions.
- Main image and gallery.
- Key specifications (validated structured fields or an ordered specification list).
- Price display mode and optional price.
- Availability note (descriptive only; not warehouse stock).
- Related packages.
- Published status and display order.
- SEO metadata.

Do not build inventory quantity management. Product availability is informational only.

#### C. Installation and Support Services

Use the reusable Services module where it fits. Extend it with CCTV-specific fields only if necessary.

Examples:
- CCTV installation.
- DVR/NVR configuration.
- Remote viewing setup on mobile devices.
- Network cabling and internet readiness consultation.
- Maintenance and troubleshooting.
- Camera relocation or additional camera installation.

Suggested fields:
- Service name and slug.
- Short and detailed description.
- Service coverage note (editable; do not hardcode a geographic promise).
- Starting price or quote-only setting (optional).
- Featured image.
- What is included / excluded.
- CTA label and contact destination.
- Display order and publication status.

#### D. Security Projects / Case Studies

Use the reusable Portfolio module where possible. A dedicated project module is not required if Portfolio can safely represent completed installations.

Suggested fields:
- Project title and slug.
- Customer/company name (only if authorized for publication; otherwise use an anonymized label).
- Site type (home, retail, office, school, warehouse, hospitality, other).
- General location (optional and only at a safe/public level).
- Scope of installation (camera count, area type, or solution summary where approved).
- Description and featured image/gallery.
- Completion date (optional).
- Testimonial relationship (optional).
- Publication status.

Do not publish private site layouts, sensitive camera placement diagrams, customer contact details, credentials, IP addresses, or other security-sensitive information.

#### E. Promotions (optional)

A simple promotion/banner capability may be implemented as a project-specific module or as a configurable section backed by settings/content.

Suggested fields:
- Campaign title and message.
- Optional image.
- CTA label and destination.
- Start/end time.
- Enabled status.

Do not create fake urgency or countdowns. A promotion must automatically stop being presented as active after its configured end time.

#### F. Testimonials, Clients, and FAQ

Prefer the reusable Testimonials and FAQ modules. Client logos can be represented through a reusable logo-cloud section and media records, or a small project-specific client/partner module if the admin needs a structured client directory.

Obtain authorization before publishing real customer names, logos, photos, testimonials, or project details. Use fictional seed entries in the demo.

## 2.3 Required public pages

The demo website should include:
1. Homepage
2. About the Company
3. CCTV Solutions / Use Cases
4. CCTV Packages Listing
5. CCTV Package Detail
6. CCTV Products / Equipment Listing (if product catalog module is enabled)
7. Product Detail (if product catalog module is enabled)
8. Installation and Support Services
9. Service Detail (if implemented)
10. Projects / Installation Portfolio
11. Project Detail (if implemented)
12. Testimonials
13. FAQ
14. Articles / Tips (optional)
15. Contact / Consultation

All package, product, service, project, FAQ, and testimonial content must be managed through CoreCMS and stored in the database. Do not hardcode catalog records into React components.

## 2.4 Homepage composition using registered sections

Build the homepage using the section builder and data-backed registered sections. Do not hardcode the entire homepage as one large JSX file.

Suggested composition:
1. **Announcement / Promotion Bar** — optional active campaign and CTA.
2. **Hero** — clear security value proposition, supporting image, primary CTA, secondary CTA.
3. **Trust / Value Propositions** — configurable benefits such as professional installation, product quality, warranty, or after-sales support. These are editable claims, not hardcoded promises.
4. **Client Logo Cloud** — demo logos only, with authorization-safe sample content.
5. **Featured CCTV Packages** — package cards loaded from published package records.
6. **Why Choose Us / Service Highlights** — editable feature grid.
7. **Custom CCTV Solution CTA** — inquiry CTA for sites needing a custom camera count or installation design.
8. **Portable / Wi-Fi Camera Highlight** — optional category or featured products.
9. **Installation and Support Services** — data from the Services module.
10. **Warranty and After-Sales Information** — editable content; never hardcode warranty promises.
11. **Projects / Case Studies** — selected published projects.
12. **Testimonials** — selected published testimonials.
13. **FAQ** — selected published FAQ entries.
14. **Final WhatsApp CTA / Contact** — clear next step.

Not every section must appear on every project. Admin users should be able to add, configure, reorder, and hide sections through the section builder.

Create project-specific section types only when they provide clear reusable value, for example:
- CCTV Package Grid
- CCTV Product Grid
- Client Logo Cloud
- Trust / Benefit Grid
- Installation Process Steps
- Warranty / Support Highlights
- WhatsApp Consultation CTA
- Project / Installation Gallery

These sections must use the existing section registration contract. Do not create a separate one-off page builder for CCTV.

## 2.5 Navigation example

**Header:** Home; CCTV Packages; CCTV Products (if enabled); Services; Projects; About; Articles (optional); Contact.

**Footer:** Company Profile; CCTV Solutions; Packages; Installation Services; FAQ; Contact Details; Social Links.

All menu items must be manageable through Navigation Menus. Do not hardcode menu structure in React.

## 2.6 WhatsApp inquiry behavior

The main conversion path is WhatsApp consultation rather than online checkout.

Requirements:
- Store the business WhatsApp destination in website settings or a dedicated contact setting. Do not hardcode it in multiple components.
- Generate a prefilled message for a package or product inquiry. Include the package/product name and relevant public URL where available.
- URL-encode message text safely.
- Use an appropriate WhatsApp deep link format and open it in a new tab/window where appropriate.
- If no WhatsApp number is configured, hide or disable the CTA with a clear admin warning rather than generating a broken link.
- Allow a general consultation CTA that does not refer to a specific package.
- Do not claim an inquiry was received by the company merely because the visitor clicked a WhatsApp link.

Example message template (content is illustrative):

> Halo, saya ingin konsultasi mengenai [Nama Paket]. Saya melihat informasi paket ini di [URL]. Bisa dibantu dengan detail dan rekomendasinya?

The admin should be able to configure the message template or at minimum the default message prefix.

## 2.7 Admin workflow to demonstrate

Use actual CMS pages and persisted records:

1. Super Admin logs into the admin panel.
2. Super Admin creates an Editor and an Author and assigns permissions.
3. Admin configures company name, logo, favicon, contact details, WhatsApp destination, social links, and service area description.
4. Admin uploads product photos, package images, project photos, and company assets to Media Library.
5. Admin creates package categories, such as Home, Business, Portable Camera, and Custom Solution.
6. Admin creates at least three CCTV packages with different equipment inclusions and price display settings.
7. Admin edits package inclusions, camera count, storage details, installation inclusion, warranty details, and CTA behavior.
8. Admin configures one package with a promotional price/date range and verifies the promo is active only within that range.
9. Admin optionally creates individual CCTV equipment/product records and links them to relevant packages.
10. Admin creates installation/support services.
11. Admin creates at least two fictional project/case-study entries and testimonials.
12. Admin creates FAQs about installation, mobile viewing, warranty, internet requirements, and package customization.
13. Author creates a draft article (e.g. CCTV placement tips); Editor publishes it.
14. Admin creates About, Contact, and other pages.
15. Admin assembles the homepage using registered sections and selects featured packages/services/projects.
16. Admin configures header/footer menus.
17. Admin configures SEO defaults and package/page metadata.
18. Visitor browses packages, opens a package detail page, and clicks the WhatsApp consultation CTA.
19. Verify the generated message contains the correct package name and URL, correctly URL-encoded.
20. Visitor must not see drafts, archived packages, expired active promotions, or unpublished projects.
21. Admin edits a page and restores a prior revision.
22. Activity logs record relevant content, package, and settings changes.

## 2.8 Public website design direction

Create an original, credible, modern security technology company website with strong conversion usability.

Design guidance:
- Professional, trustworthy, technology-oriented visual language.
- Clear primary CTA for consultation.
- Strong visual hierarchy without clutter.
- Package cards make price, camera count, included equipment, installation, and warranty easy to compare.
- Clear distinction between exact price, starting price, and quote-only packages.
- Product imagery must be relevant and consistently cropped.
- Technical details should be readable and organized.
- Use trust signals carefully and only when the content is configured by the administrator.
- Display customer logos and testimonials only from approved/published records.
- Responsive desktop, tablet, and mobile layouts.
- Mobile WhatsApp CTA should be accessible without obstructing content.
- Provide accessible contrast, semantic headings, form labels, and visible focus states.

Do not clone Nusratech's website or copy its exact visual design. Use the reference to understand the business content model and conversion flow, then create an original design for the fictional company.

The public site and admin panel are separate presentation experiences. CCTV-specific styling and catalog assumptions must not be hardcoded into CoreCMS core.

---

# PART 3 — PHASED EXECUTION PLAN

Treat each phase as a delivery gate. Complete and verify a phase before declaring it complete.

## Phase 0 — Repository audit and technical baseline

Tasks:
- Inspect repository and toolchain.
- Confirm Laravel + Inertia React setup.
- Confirm SQLite connection and migrations.
- Confirm frontend build.
- Identify test/lint commands.
- Document existing architecture and implementation plan.

Exit criteria:
- App boots.
- SQLite works.
- An Inertia React page renders.
- Baseline test/build commands are known.

## Phase 1 — Core foundation

Tasks:
- Authentication.
- Admin layout and navigation.
- User CRUD.
- Roles and permissions.
- Server-side authorization.
- Dashboard with database-backed metrics.
- Initial admin setup/seed process.

Exit criteria:
- Admin can log in.
- Unauthorized users cannot access admin pages.
- Role/permission checks work in backend and frontend.
- Dashboard uses real data.

## Phase 2 — Core content management

Tasks:
- Pages CRUD, slugs, and status lifecycle.
- Media uploads and library.
- Media picker.
- Website settings.
- Navigation menus and nested items.
- SEO fields.
- Public page routes.

Exit criteria:
- Admin creates and publishes a page with media.
- Menus render publicly from database data.
- Draft pages are not public.
- Page metadata renders correctly.

## Phase 3 — Section builder

Tasks:
- Section registry contract.
- Section data validation.
- Initial Hero, Rich Text, Image and Text, Feature Grid, CTA sections.
- Add/edit/remove sections.
- Enable/disable and reorder sections.
- Public renderer.
- Authorized draft preview.

Exit criteria:
- Admin composes a page from multiple sections.
- Section data persists and validates.
- React components render registered sections.
- Unknown section types fail gracefully.
- A new section can be registered without rewriting the editor or renderer.

## Phase 4 — Reusable domain modules

Tasks:
- Module registry/configuration.
- Services.
- Portfolio / Projects.
- Testimonials.
- FAQ.
- Posts/Articles if included in the CoreCMS release.

Exit criteria:
- Each reusable module can be enabled/disabled.
- Disabled module routes are inaccessible.
- CRUD, publication, and public rendering work for enabled modules.
- Module permissions are enforced.

## Phase 5 — Optional project-specific modules

This phase is optional. Implement a domain module only when the active project profile requires it. The CCTV items below apply only to the SentraGuard/CCTV profile.

Tasks:
- CCTV Packages module.
- Package categories and structured inclusions.
- Optional CCTV Equipment/Product Catalog.
- Package-to-product relationships where applicable.
- Configurable base/promo/starting/quote-only price display.
- Promotion date validation and active-window behavior.
- CCTV-specific service extensions only if the reusable Services module cannot represent the required data cleanly.
- WhatsApp settings and configurable inquiry links.
- CCTV-specific sections registered through the standard section registry.

Exit criteria:
- CCTV modules register without changing CoreCMS core business logic.
- Package data, inclusions, price modes, and publication states validate.
- WhatsApp CTA is generated from configuration and has a correctly encoded message.
- Expired promotions are not shown as active.
- At least one project-specific module has automated tests.

## Phase 6 — Optional CCTV company demo website

Run this phase only when the user explicitly selects the SentraGuard/CCTV example profile.

Tasks:
- Create fictional CCTV/Security Company preset/configuration.
- Add fictional sample data through seeders.
- Build the project-specific public layout.
- Build homepage through registered sections.
- Build package listing and package detail pages.
- Build service, project, FAQ, testimonial, and contact pages as enabled.
- Configure header/footer menus.
- Configure default and per-content SEO.
- Verify WhatsApp inquiry links.
- Verify desktop and mobile layouts.

Exit criteria:
- CCTV company website is navigable end-to-end.
- Packages and key business content are managed through the CMS.
- Public design is independent from admin presentation.
- Seed content is fictional and no Nusratech identity/content has been copied.
- No e-commerce functionality is implied or required.

## Phase 7 — Quality, security, and documentation

Tasks:
- Test authorization paths.
- Test draft/unpublished visibility.
- Test uploads and media deletion behavior.
- Test section validation/rendering.
- Test disabled module behavior.
- Test package relationships and price validation.
- Test promotion date windows.
- Test WhatsApp link generation and URL encoding.
- Test public routes and 404 behavior.
- Verify production build.
- Document installation, admin setup, modules, sections, presets, backup, and deployment.

Exit criteria:
- Critical tests pass.
- Build succeeds.
- No known critical security issue remains unaddressed.
- A new developer can start another website from the starter using the documentation.

---

# PART 4 — REQUIRED TEST MATRIX

Add automated tests for critical cases. Do not rely only on screenshots or manual clicking.

| Area | Test | Expected result |
|---|---|---|
| Authentication | Guest opens admin route | Redirected or denied |
| Authorization | Author tries to manage users | Denied |
| Authorization | Editor publishes without permission | Denied |
| Pages | Create page with duplicate slug | Unique slug or validation error |
| Pages | Visitor opens draft page | 404/denied |
| Pages | Restore prior revision | Content restored and history retained |
| Media | Upload disallowed file | Rejected |
| Media | Use uploaded media in a section | Correct media displayed |
| Menus | Create nested navigation | Correct hierarchy rendered |
| Menus | Create cyclic parent relationship | Rejected |
| Sections | Add valid section | Saved and rendered |
| Sections | Submit malformed section data | Validation error |
| Sections | Render unknown section type | Graceful fallback; no fatal error |
| Modules | Disable a module | Admin menu and routes unavailable |
| Project profile | Seed a blank profile | Core roles/users only; no previous project content or modules |
| Modules | Disable a module | Admin menu, routes, permissions, and seed content unavailable |
| Packages | Create/edit/publish a package (CCTV profile only) | Persisted and rendered correctly |
| Packages | Package has malformed inclusions (CCTV profile only) | Rejected by validation |
| Packages | Visitor opens draft/archived package (CCTV profile only) | 404/denied |
| Pricing | Promotional price exceeds base price (CCTV profile only) | Rejected or follows documented pricing rule |
| Promotions | Promotion is outside active date window (CCTV profile only) | Not shown as active |
| Pricing | Quote-only package has no numeric price (CCTV profile only) | Displays inquiry CTA without broken price |
| Catalog | Package references a product (CCTV profile only) | Correct product relationship is displayed |
| WhatsApp | Generate package inquiry link (CCTV profile only) | Correct destination and URL-encoded message |
| WhatsApp | No destination is configured (CCTV profile only) | CTA is safely hidden/disabled with admin warning |
| Services | Publish installation service (when enabled) | Visible on public service page |
| Portfolio | Publish project case study (when enabled) | Visible without exposing private details |
| SEO | Published content has SEO values | Correct meta tags rendered |
| Activity | User changes content/settings | Activity record created |
| Public UI | Mobile package cards and CTA | Usable without horizontal overflow |

---

# PART 5 — PROMPTS TO USE DURING DEVELOPMENT

The Master Prompt remains the overall instruction. Use these shorter prompts to direct work in later sessions.

## Prompt 1 — Start the project

Read both `app_summary.md` and `CORECMS_VIBE_CODING_MASTER_PROMPT.md` completely.

Start with Phase 0. Inspect the repository, report its current state, verify the technology stack and SQLite connection, then create the implementation plan and architecture notes. Do not overwrite working code. Once the audit and plan are ready, begin Phase 1. Do not stop after writing the plan.

## Prompt 2 — Continue the next phase

Read the project specification and current `docs/IMPLEMENTATION_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/DECISIONS.md`, and `docs/NEXT_STEPS.md` if present.

Verify the actual repository state instead of assuming the previous report is correct. Identify the next incomplete phase, implement it as a complete working slice, run relevant tests/build checks, fix failures, and update documentation.

Do not duplicate completed work. Do not mark unfinished functionality as complete.

## Prompt 3 — Audit architecture and modularity

Review the implementation against the architecture requirements.

Verify that:
- Core functionality is independent from optional modules.
- Reusable domain modules can be enabled/disabled.
- Project-specific modules can register routes, permissions, navigation, migrations, and frontend capabilities without changing core business logic.
- The section registry is not one giant conditional statement.
- Public React components do not query the database.
- Project-specific frontend design is not hardcoded into CMS core.
- Disabled modules are inaccessible through direct URLs.
- No multi-tenant architecture has been introduced.

Report concrete findings with file paths. Fix safe architectural violations, add tests, and update `docs/DECISIONS.md`.

## Prompt 4 — Optional: complete the CCTV company example

Use this prompt only when the user explicitly requests the SentraGuard/CCTV project profile.

Implement and verify the fictional CCTV/Security Company website defined in Part 2.

Use the CMS admin to manage real persisted package, product, service, project, testimonial, FAQ, and page content. Do not hardcode catalog records into React components.

Use the Nusratech package page only as a reference for business-content patterns and conversion flow. Do not copy its brand, logo, phone number, customer identities, testimonials, images, exact wording, package names, prices, warranties, claims, or visual design. Use an original fictional company identity and clearly fictional demo data.

Build the CCTV frontend as a project-specific presentation layer using CoreCMS data and registered sections. Main purchase/consultation CTAs should open WhatsApp with correctly encoded package/product context. Do not build cart, checkout, payment gateway, inventory, or order management.

Run the test matrix and report incomplete cases honestly.

## Prompt 5 — Production readiness review

Review authentication/authorization, validation and mass assignment, file uploads, public exposure of drafts, SEO/sitemap, database integrity and SQLite operations, N+1 queries and pagination, package pricing and promotion behavior, WhatsApp link generation, error handling, responsive UI/accessibility, test coverage/build status, and setup/deployment/backup documentation.

Fix high-priority defects. Do not claim production readiness if critical issues remain. Produce a prioritized list of remaining risks.

## Prompt 6 — Prove reusability with a second project

## Prompt 6 — Prove reusability with another project

Use the same CoreCMS foundation to create a separate project type selected by the user, such as a village website, news portal, education site, or company profile.

Treat it as a separate installation/project, not another tenant. Select a fresh project profile, use only its seeders and enabled modules, and replace the old project's presentation/content. Reuse CoreCMS unchanged where possible. Do not preserve CCTV-specific presentation or assumptions unless the selected project is the CCTV example.

Document what was reused unchanged, which modules were enabled, which custom sections were added, what project-specific code was required, and which improvements should become reusable CoreCMS capabilities.

---

# PART 6 — HANDOFF AND PROGRESS REPORT FORMAT

At the end of every phase, report:

## Phase [number] — [name]

**Status:** Complete / Partial / Blocked

**Implemented**
- Concrete features and workflows.

**Important files**
- Relevant files and folders.

**Database**
- Migrations, seeders, and required commands.

**Verification**
- Tests run.
- Build/lint results.
- Manual workflows checked.

**Known limitations**
- Specific unfinished behavior or constraints.

**Next step**
- Next phase and first concrete task.

Maintain these files and keep them accurate:
- `docs/IMPLEMENTATION_STATUS.md`
- `docs/DECISIONS.md`
- `docs/NEXT_STEPS.md`

---

# FINAL SUCCESS CRITERIA

CoreCMS succeeds only when it is more than a CMS that can display one demo website. It must demonstrate that:

1. A developer can install the starter and configure a website.
2. Core functionality works independently from domain modules.
3. Reusable domain modules can be enabled or disabled.
4. Project-specific capabilities can be added without rewriting CoreCMS core.
5. Pages can be composed from registered sections.
6. Public presentation can differ completely from the admin interface.
7. The active project's content and enabled modules are manageable through the CMS.
8. Drafts and unauthorized operations are protected.
9. Critical workflows have automated tests.
10. Documentation is sufficient for another developer or AI agent to continue development.

**Build a reusable development foundation, not a one-off CCTV website.**
