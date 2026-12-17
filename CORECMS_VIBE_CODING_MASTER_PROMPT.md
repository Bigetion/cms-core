# CoreCMS — Master Vibe-Coding Prompt & Implementation Playbook

> **Use this document together with `app_summary.md`.** The app summary defines the product and functional requirements. This playbook tells an AI coding agent how to implement, test, and validate the product. Give both files to your coding agent.

## Active project profile

CoreCMS is the reusable foundation; the website currently being built is a separate project. Check `CMS_PROJECT_PROFILE` and the enabled modules before seeding or adding project-specific features. Do not carry demo content, routes, permissions, navigation, or modules from another project into the active profile. Project-specific examples must stay on their own branches and are included only when selected by the user.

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

**Project-Specific Modules** — added only to a selected project without changing core functionality. Examples include booking workflows, local services, or village administration features; none is enabled by default.

Module registration must have a clear, documented contract. A module should be able to register its routes, permissions, admin navigation, migrations, and public capabilities using Laravel conventions.

Do not build a plugin marketplace or arbitrary runtime code loader. Extensibility means a developer can add a normal Laravel module/folder and register it cleanly.

A disabled module must not merely disappear from the sidebar. Its routes and operations must also be unavailable.

#### E4. Project presets

Provide project profiles such as Blank, Company Profile, News Portal, Blog, Education, or Village. A profile may define enabled modules, a project seeder, default menu locations, and optional demo content. Presets are configuration starting points, not separate products. Developers can customize them. Use only the profile selected for the current task.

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
- A project-specific example only when selected by the user and kept on its own branch; never include it in the CoreCMS baseline.
- `docs/IMPLEMENTATION_STATUS.md` listing completed, partial, and deferred items.

Never mark deferred items as complete.

---

# PART 2 — PHASED EXECUTION PLAN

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

## Phase 5 - Optional project-specific capabilities

This phase is optional. Add project-specific functionality only when the selected profile requires it. Keep project code, routes, permissions, seed data, and presentation on a branch created from the current CoreCMS baseline.

Tasks:
- Identify reusable capabilities before adding domain-specific code.
- Register project-specific configuration and seeders only in the project branch.
- Keep project routes, permissions, navigation, and UI out of CoreCMS core.
- Add focused tests for the selected project's behavior.

Exit criteria:
- The project works without changing unrelated CoreCMS behavior.
- Its data and modules are explicit and isolated from other profiles.
- Core-worthy improvements are proposed separately for the CoreCMS baseline.

## Phase 6 - Optional project example

Run this phase only when the user selects an example project type. Create the example on its own branch from the latest CoreCMS baseline.

Tasks:
- Select and register the example's profile and enabled modules on that branch.
- Add project-specific seed data without overwriting existing content.
- Build the example's public presentation and navigation.
- Verify the profile, routes, modules, and content with automated tests.

Exit criteria:
- The example is usable end-to-end on its own branch.
- The CoreCMS baseline remains project-neutral.
- Project examples are never merged wholesale into the CoreCMS baseline.

## Phase 7 — Quality, security, and documentation

Tasks:
- Test authorization paths.
- Test draft/unpublished visibility.
- Test uploads and media deletion behavior.
- Test section validation/rendering.
- Test disabled module behavior.
- Test project-specific module validation and publication behavior where applicable.
- Test date-dependent project behavior where applicable.
- Test outbound inquiry links and URL encoding where applicable.
- Test public routes and 404 behavior.
- Verify production build.
- Document installation, admin setup, modules, sections, presets, backup, and deployment.

Exit criteria:
- Critical tests pass.
- Build succeeds.
- No known critical security issue remains unaddressed.
- A new developer can start another website from the starter using the documentation.

---

# PART 3 — REQUIRED TEST MATRIX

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
| Project profile | Seed a blank profile | Core roles/users only; no previous project content or modules |
| Modules | Disable a module | Admin menu, routes, permissions, and seed content unavailable |
| Project profile | Seed a selected project profile | Only its registered seeder and enabled modules are applied |
| Services | Publish a service (when enabled) | Visible on public service page |
| Portfolio | Publish project case study (when enabled) | Visible without exposing private details |
| SEO | Published content has SEO values | Correct meta tags rendered |
| Activity | User changes content/settings | Activity record created |
| Public UI | Responsive public page and primary CTA | Usable without horizontal overflow |

---

# PART 4 — PROMPTS TO USE DURING DEVELOPMENT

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

## Prompt 4 - Build a selected project example

Use this prompt only when the user explicitly selects a project type.

Create the project example on a separate branch from the latest CoreCMS baseline. Configure only its profile and required modules. Keep its branding, routes, seed content, permissions, and project-specific presentation out of the CoreCMS baseline.

Use persisted CMS data for managed content. Do not copy another brand's protected identity, assets, claims, or content. Add focused tests and report what was reused from CoreCMS versus what remains project-specific.

Run relevant tests and the frontend build before reporting completion.

## Prompt 5 — Production readiness review

Review authentication/authorization, validation and mass assignment, file uploads, public exposure of drafts, SEO/sitemap, database integrity and SQLite operations, N+1 queries and pagination, project-specific pricing and outbound links where applicable, error handling, responsive UI/accessibility, test coverage/build status, and setup/deployment/backup documentation.

Fix high-priority defects. Do not claim production readiness if critical issues remain. Produce a prioritized list of remaining risks.

## Prompt 6 — Prove reusability with another project

Use the same CoreCMS foundation to create a separate project type selected by the user, such as a village website, news portal, education site, or company profile.

Treat it as a separate installation/project, not another tenant. Start from the latest CoreCMS baseline on its own branch, select only the required profile and modules, and add project-specific presentation/content there. Reuse CoreCMS unchanged where possible; do not carry another project's branding, seed data, routes, or assumptions forward.

Document what was reused unchanged, which modules were enabled, which custom sections were added, what project-specific code was required, and which improvements should become reusable CoreCMS capabilities.

---

# PART 5 — HANDOFF AND PROGRESS REPORT FORMAT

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

**Build a reusable development foundation, not a one-off project website.**
