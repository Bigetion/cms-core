# CoreCMS — Application Summary & AI Implementation Brief

> **Document purpose:** This file is the source of truth for an AI coding agent implementing CoreCMS. Follow the requirements and architectural decisions below. If a detail is not specified, choose the simplest maintainable Laravel-native solution and document the decision.

## 1. Product Overview

**Product name:** CoreCMS  
**Product type:** Reusable, modular CMS and website starter foundation  
**Primary users:** Developer/administrator, website administrators, editors, authors  
**Primary goal:** Reduce repetitive work when building company websites, news portals, blogs, organization websites, portfolios, and other content-driven websites.

CoreCMS is an internal development foundation, not a hosted multi-tenant SaaS product. Each website is a separate installation with its own database, content, configuration, and frontend. A developer starts a new website from the CoreCMS starter repository, selects an initial preset, enables the required modules, and customizes the public-facing design.

**Product principle:** Build once, reuse everywhere, customize when necessary.

The target is to reduce website development time by approximately 60%. Treat this as a measurable goal, not a guaranteed outcome. Track time spent on setup and repeated CMS functionality across projects to validate the improvement.

## 2. Technology Stack — Strict Constraint

Use only the following application stack:

- **Backend:** Laravel
- **Frontend:** ReactJS
- **Server/client bridge:** Inertia.js
- **Database:** SQLite

Use Laravel's native capabilities and conventions wherever practical: routing, middleware, validation, policies/gates, Eloquent, migrations, queues only if later required, filesystem, and authentication.

Do not introduce another database, a separate backend API, a second frontend framework, or an unnecessary service architecture. Do not add a UI component library, CSS framework, rich-text editor, or icon package without first checking the existing project dependencies and documenting why the addition is needed. Prefer a small, consistent dependency footprint.

Use the Laravel and Inertia versions compatible with the existing project. Do not upgrade major versions just for convenience.

## 3. Non-Negotiable Architecture Decisions

### 3.1 Modular Monolith

Build one Laravel application with clear boundaries between core functionality and optional modules. Do not split the system into microservices.

### 3.2 Single Website per Installation

One CoreCMS installation represents one website. There is no tenant switcher, tenant isolation layer, or multi-tenant SaaS billing system.

Each new website gets its own copy of the starter repository and its own SQLite database.

### 3.3 Core, Modules, and Presentation Must Be Separated

- **Core:** Authentication, authorization, dashboard, pages, media, menus, settings, SEO foundations, activity logs, and shared infrastructure.
- **Modules:** Optional domain features such as posts/news, services, portfolio, team, testimonials, and FAQ.
- **Presentation:** Public layouts, page templates, section components, styles, and project-specific UI.

A module must not make unrelated core features depend on it. Public frontend components must not contain database queries or business logic.

### 3.4 Section-Based Page Builder — Not a Freeform Visual Builder

Use a controlled, schema-driven section builder. Administrators assemble a page from predefined sections and edit each section's fields.

Do not build a freeform canvas, arbitrary positioning editor, Elementor clone, or complex drag-and-drop visual builder in the MVP. Start with simple reorder controls (move up/down); drag-and-drop may be considered later if it provides clear value.

Each section has:
- A stable type identifier.
- A validated data schema.
- A React renderer component.
- Optional presentation/configuration settings.
- A display order and visibility flag.

Unknown or disabled section types must fail gracefully; they must not crash the entire page.

### 3.5 Start as a Laravel Starter Repository, Not a Laravel Package

Develop CoreCMS as a standalone Laravel starter repository. Do not prematurely extract it into a Composer package.

This gives each project full control over its code and makes project-specific customization straightforward. Consider extracting stable, genuinely reusable parts into internal packages only after multiple real projects validate the abstractions.

### 3.6 Keep the Database Portable

SQLite is the required database for the initial product. Use Eloquent and Laravel Query Builder, migrations, indexes, foreign keys, and portable schema patterns. Avoid SQLite-specific SQL where an equivalent Laravel abstraction exists. Keep future migration to another relational database possible, but do not implement database switching as an MVP feature.

## 4. Product Scope

### 4.1 Core Features — Always Available

1. Authentication
2. User management
3. Roles and permissions
4. Dashboard
5. Pages
6. Media library
7. Navigation menus
8. Website settings
9. SEO fields and public metadata rendering
10. Activity logs
11. Content revisions (at least for pages; extend to posts when module is implemented)
12. Shared admin UI components and utilities

### 4.2 Optional Modules

Implement modules independently and make them configurable:

- Posts / News / Blog
- Services
- Portfolio / Projects
- Team Members
- Testimonials
- FAQ

The module list is a starting set, not a reason to build every module before the core is stable.

### 4.3 Explicitly Out of Scope for MVP

- Multi-tenant SaaS
- Freeform visual page builder
- Plugin marketplace
- Headless CMS / public REST API
- E-commerce and payment processing
- Multilingual content workflow
- Real-time collaborative editing
- Advanced editorial approval workflow
- Cloud media provider integrations
- AI content generation
- Complex analytics
- Theme marketplace

Do not implement out-of-scope features unless the product owner explicitly changes the scope.

## 5. Roles and Authorization

Provide a secure authorization model.

Suggested default roles:

| Role | Intended access |
|---|---|
| Super Admin | Full access, including users, roles, permissions, and settings |
| Administrator | Manage website content and permitted settings |
| Editor | Manage and publish content |
| Author | Create and manage own content, subject to permissions |

Requirements:
- Authorization must be enforced on the server with middleware, policies, or gates.
- Hiding a sidebar item is not authorization.
- Controllers/actions must authorize every protected operation.
- Seed a safe initial administrator using a documented setup process. Do not hardcode production credentials.
- Use granular permissions where useful, such as `pages.view`, `pages.create`, `pages.update`, `pages.delete`, `pages.publish`, `media.manage`, `users.manage`, and module-specific equivalents.
- The frontend may receive the current user's permitted capabilities for UI rendering, but the backend remains authoritative.

## 6. Admin Experience

Create a modern, clean, responsive admin interface. Prioritize clarity, consistency, and efficient content workflows over decorative complexity.

### 6.1 Main Layout

**Sidebar**
- Dashboard
- Content
  - Pages
  - Posts (only if module enabled)
- Modules (show only enabled modules and permitted items)
  - Services
  - Portfolio
  - Team
  - Testimonials
  - FAQ
- Media Library
- Navigation Menus
- Users & Roles
- Activity Logs
- Settings

**Top bar**
- Breadcrumb / page context
- Page title where appropriate
- Optional quick search (do not show a nonfunctional control)
- Public website preview link
- User profile and logout

**Main content**
- Responsive forms and tables
- Clear empty, loading, success, and error states
- Server-side validation feedback
- Confirmation for destructive actions
- Pagination and search/filter controls for growing datasets
- Accessible labels, keyboard interactions, and focus states

### 6.2 Shared Admin Components

Build reusable components where repetition is real:
- Form fields and validation messages
- Buttons and action menus
- Data table
- Pagination
- Status indicator
- Modal/dialog
- Confirmation dialog
- Empty state
- Page header and breadcrumbs
- Media picker
- Rich-text/content editor integration (choose a lightweight solution only when needed)

Avoid creating a large abstraction for a component used only once.

## 7. Core Feature Requirements

### 7.1 Dashboard

Show useful operational summaries:
- Published pages
- Draft pages
- Published posts and drafts when Posts module is enabled
- Media count
- Recent content changes
- Recent activity

Only show metrics the current user is authorized to see. Dashboard figures must come from real database data, not hardcoded placeholders.

### 7.2 Pages Management

Page fields:
- Title
- Slug
- Excerpt / description
- Content or section data
- Featured image (optional)
- Template identifier
- Status: `draft`, `published`, `archived`
- Published timestamp
- SEO metadata
- Created by / updated by
- Timestamps and soft-delete fields where appropriate

Required operations:
- List, search, filter, paginate
- Create, edit, preview, publish/unpublish, archive, delete
- Slug generation with collision handling
- Server-side validation
- Revision history and restore
- Public page resolution by slug
- Draft pages must not be publicly accessible

Do not assume all page content must be built from sections. Allow a suitable default template/content strategy, but make the section builder the primary reusable composition mechanism.

### 7.3 Section Builder

Provide a registry-driven architecture so new sections can be added without rewriting the page editor or renderer.

Initial section types should be practical and reusable:
- Hero
- Rich Text
- Image and Text
- Feature Grid
- Service Grid
- Portfolio Grid
- Article Grid (only when Posts module is enabled)
- Team Grid
- Testimonials
- Statistics
- Logo Cloud
- Gallery
- FAQ
- Call to Action
- Contact Information

The initial release may implement a smaller subset (Hero, Rich Text, Image and Text, Feature Grid, CTA) before adding the rest.

**Section data example:**

```json
[
  {
    "id": "unique-section-id",
    "type": "hero",
    "enabled": true,
    "data": {
      "title": "Welcome to Our Company",
      "description": "We provide professional solutions.",
      "buttonText": "Learn More",
      "buttonUrl": "/about",
      "imageId": 12
    },
    "settings": {}
  }
]
```

Implementation requirements:
- Persist section instances in a JSON-capable field supported by the SQLite version used by the project; validate and normalize data in the application.
- Generate stable IDs for section instances.
- Store media references as media IDs where practical, not hardcoded storage URLs.
- Validate each section's data on the server using a registry/schema or dedicated validators.
- Provide a clear fallback for an unknown section type.
- Do not trust client-submitted section types or fields.
- Ensure public rendering only uses registered, enabled section types.
- Support add, edit, duplicate (optional), remove, enable/disable, and reorder.
- Start with move-up/move-down controls.

**Registry concept (illustrative, adapt to Laravel conventions):**

```php
SectionRegistry::register('hero', HeroSection::class);
SectionRegistry::register('rich-text', RichTextSection::class);
```

The registry should provide section metadata and validation/rendering contracts without coupling all sections into one giant conditional statement.

### 7.4 Media Library

Support image and document uploads through Laravel Filesystem.

Metadata:
- Original filename
- Stored filename/path
- MIME type
- File size
- Alt text
- Caption
- Uploader
- Timestamps

Features:
- Upload and validate files
- Browse, search, and filter
- Select media from content forms
- Edit alt text and caption
- Delete with safe reference handling

Security:
- Validate MIME type and file size on the server.
- Generate safe stored filenames.
- Do not trust extensions or client-provided MIME types.
- Restrict executable files.
- Use Laravel's storage abstraction.
- Avoid deleting a media file while it is still referenced unless the user confirms and the behavior is safe.
- Do not expose private files through public URLs.

Image transformations/thumbnails can be deferred unless the existing dependencies support them cleanly.

### 7.5 Navigation Menus

Support multiple menu locations such as:
- Header
- Footer
- Sidebar

Menu item fields:
- Menu ID
- Parent item (optional)
- Label
- Link type: internal page or custom URL
- Page reference or URL
- Open in new tab
- Display order
- Visibility/enabled flag

Support nested items with a reasonable depth limit. Validate parent relationships to prevent cycles. Public frontend retrieves a menu by location. Do not expose admin-only menu data.

### 7.6 Website Settings

Provide structured settings for:
- Website name and description
- Logo and favicon
- Contact email and phone
- Address
- Social links
- Homepage selection
- Posts page selection (when Posts module is enabled)
- Basic appearance values such as brand colors

Use a typed/validated settings service or a well-defined key/value model. Do not scatter raw settings lookups throughout controllers and React components. Cache only when invalidation is reliable; correctness comes first.

Do not expose secrets in settings sent to Inertia.

### 7.7 SEO

Support per-page and per-post (when enabled):
- SEO title
- Meta description
- Canonical URL
- Open Graph title
- Open Graph description
- Open Graph image
- Robots index/follow options

Also provide:
- Sensible default metadata from website settings
- Correct title and description rendering
- Open Graph tags
- Sitemap generation for published, indexable content
- Configurable robots.txt behavior

Do not claim SEO ranking improvements; implement technically correct metadata and crawlability.

### 7.8 Activity Logs and Revisions

Activity logs should record important events:
- Login/logout where appropriate
- Create/update/delete content
- Publish/archive content
- Media upload/delete
- Menu changes
- Important settings changes
- User and role changes

Each log should capture actor, action, subject type/ID, safe summary, and timestamp. Avoid storing passwords, tokens, secrets, or unnecessary personal data.

Page revisions should preserve relevant content snapshots, author, and timestamp. Restoring a revision must create a new revision or otherwise preserve an audit trail; do not silently erase history.

## 8. Optional Module Specifications

Each module should own its routes, controllers, models, migrations, validation, permissions, admin navigation registration, and frontend integration.

### 8.1 Posts / News

Fields:
- Title, slug, excerpt, body/sections
- Featured image
- Author
- Categories (many-to-many)
- Tags (many-to-many)
- Status: draft, in_review (optional initially), published, archived
- Published timestamp
- Featured flag
- SEO metadata
- Created/updated timestamps

Features:
- CRUD, search, filters, pagination
- Category and tag management
- Author attribution
- Publish/unpublish
- Public post detail and listing
- Related/featured/latest post queries as needed

### 8.2 Services

Fields:
- Name, slug, short description, content
- Icon or image
- Display order
- Status
- SEO metadata if public detail pages are supported

### 8.3 Portfolio / Projects

Fields:
- Title, slug, description/content
- Featured image and optional gallery
- Client (optional)
- Project URL (optional)
- Project date (optional)
- Category
- Display order
- Status

### 8.4 Team Members

Fields:
- Name
- Position
- Biography
- Photo
- Social links
- Display order
- Status

### 8.5 Testimonials

Fields:
- Person/customer name
- Position/company (optional)
- Photo (optional)
- Testimonial text
- Rating (optional)
- Display order
- Status

### 8.6 FAQ

Fields:
- Question
- Answer
- Category (optional)
- Display order
- Status

## 9. Module System and Configuration

Use a central module registry/configuration. A simple initial configuration is acceptable:

```php
// config/cms.php
return [
    'modules' => [
        'posts' => true,
        'services' => false,
        'portfolio' => false,
        'team' => false,
        'testimonials' => false,
        'faq' => false,
    ],
];
```

Pages, media, menus, settings, and authorization are core capabilities, not optional modules.

Requirements:
- Disabled modules must not appear in admin navigation.
- Disabled module routes must be unavailable, not merely hidden in the UI.
- Disabled module data must not be queried by unrelated core screens.
- Module-specific permissions must be registered consistently.
- A module should register its own navigation items and public routes through a documented mechanism.
- Keep module activation simple for the initial version; a database-driven module marketplace is not required.
- Do not dynamically execute arbitrary code from module configuration.

## 10. Project Presets

Presets are starter configurations, not separate CMS products.

### Company Profile
Suggested modules: Services, Portfolio, Team, Testimonials, FAQ.  
Suggested sections: Hero, About/Rich Text, Services, Portfolio, Statistics, Team, Testimonials, FAQ, Contact, CTA.

### News Portal
Suggested modules: Posts/News.  
Suggested sections: Hero News, Breaking News, Featured Articles, Latest Articles, Category Articles, Popular Articles.

### Blog
Suggested modules: Posts.  
Suggested sections: Featured Post, Latest Posts, Categories, Popular Posts, Author Profile.

A preset should configure initial module choices, default menu locations, and optional starter content. The developer must be able to change everything afterward.

## 11. Public Website Rendering

The public website uses React pages through Inertia. It shares the Laravel application and does not require a separate API.

Request flow:

1. Visitor requests a URL.
2. Laravel resolves the route.
3. Controller retrieves only published, publicly visible content.
4. Laravel returns an Inertia response with the required page data.
5. React renders the project-specific layout and registered sections.

Rules:
- Public controllers must not return drafts or archived content.
- Public page templates and layouts belong to the presentation layer.
- Section components must be presentational and receive validated data as props.
- Keep database access in Laravel, not in React section components.
- Allow project-specific layouts, headers, footers, styles, and custom components.
- Provide a clear 404 response for unknown slugs.
- Previewing drafts must require authenticated, authorized access and must not expose draft content publicly.

## 12. Suggested Code Organization

Adapt to the Laravel version and existing project conventions. This is a guide, not a reason to force unnecessary folders.

```text
app/
├── Http/
│   ├── Controllers/
│   │   ├── Admin/
│   │   └── Frontend/
│   └── Middleware/
├── Models/
├── Modules/
│   ├── Posts/
│   │   ├── Models/
│   │   ├── Http/Controllers/
│   │   ├── Services/
│   │   ├── Policies/
│   │   └── ...
│   ├── Services/
│   ├── Portfolio/
│   ├── Team/
│   ├── Testimonials/
│   └── Faq/
└── Support/
    ├── Modules/
    ├── Sections/
    └── Settings/

resources/js/
├── Layouts/
│   ├── AdminLayout.jsx
│   └── WebsiteLayout.jsx
├── Pages/
│   ├── Admin/
│   │   ├── Dashboard/
│   │   ├── Pages/
│   │   ├── Media/
│   │   ├── Menus/
│   │   ├── Users/
│   │   └── Settings/
│   └── Website/
├── Components/
│   ├── UI/
│   ├── Forms/
│   ├── Tables/
│   ├── Media/
│   └── Sections/
├── Hooks/
└── lib/

routes/
├── web.php
├── admin.php
└── frontend.php

database/
├── migrations/
└── seeders/

config/
└── cms.php
```

Keep controllers thin. Put reusable business rules in focused services/actions where appropriate. Avoid generic repositories or abstractions unless they solve a demonstrated problem.

## 13. Database Design — Initial Direction

Use migrations as the source of truth. Define foreign keys, indexes, unique constraints, and delete behavior deliberately.

Suggested core tables:
- `users`
- `roles`
- `permissions`
- `role_user` (if users can have multiple roles)
- `permission_role`
- `pages`
- `page_revisions`
- `media`
- `menus`
- `menu_items`
- `settings`
- `activity_logs`

Posts module:
- `posts`
- `categories`
- `tags`
- `category_post`
- `post_tag`

Optional modules:
- `services`
- `projects`
- `project_categories`
- `team_members`
- `testimonials`
- `faqs`

Design notes:
- Use unique slugs with an explicitly chosen scope (global or per content type).
- Index status, slug, publication date, and frequently filtered foreign keys.
- Use JSON fields for section data and structured settings only where flexibility is valuable.
- Use relational tables for entities that need independent querying, filtering, or relationships.
- Use soft deletes where recovery is useful; define how unique slugs behave after soft deletion.
- Do not create every optional module table in the initial migration set if the module is not part of the MVP. Keep module migrations isolated and loadable.
- Verify SQLite foreign-key enforcement and JSON behavior in the actual runtime environment.

## 14. Security, Reliability, and Performance

Security requirements:
- Protect admin routes with authentication.
- Enforce authorization server-side for every protected action.
- Validate all input server-side.
- Validate and restrict uploads.
- Sanitize rich text output using a maintained, appropriate approach.
- Prevent mass-assignment vulnerabilities with explicit validation and fillable/guarded model configuration.
- Use CSRF protection.
- Do not leak secrets or private paths to Inertia props.
- Avoid unsafe raw SQL and unsafe HTML rendering.
- Log important actions without logging credentials or tokens.

Reliability:
- Use database transactions for multi-step writes where consistency matters.
- Handle missing media and deleted relationships gracefully.
- Provide useful validation and error messages.
- Include database backup/restore guidance for SQLite deployments.
- Ensure file deletion and database updates cannot leave avoidable orphaned records/files.

Performance:
- Paginate admin listings.
- Eager-load relationships to avoid N+1 queries.
- Select only required columns for public pages.
- Cache only stable, frequently accessed data with explicit invalidation.
- Optimize image delivery where practical.
- Avoid shipping admin-only JavaScript to public pages when the build setup allows separation.
- Do not prematurely optimize at the expense of maintainability.

SQLite operational note: SQLite is appropriate for the intended simple deployment and initial usage. It has write-concurrency limitations compared with a database server. Document this constraint and revisit the database choice if a project develops sustained concurrent write workloads.

## 15. Implementation Roadmap

Implement in small, testable phases. Do not generate the entire application in one unreviewed pass.

### Phase 0 — Inspect and Establish the Project
- Inspect the repository and installed dependencies.
- Confirm Laravel, React, Inertia, and SQLite versions/configuration.
- Preserve working project conventions.
- Document any missing prerequisites.
- Create a concise implementation plan before major changes.

**Exit criteria:** Application boots, SQLite connection works, and the Inertia React entry point renders.

### Phase 1 — Core Foundation
- Authentication
- Admin layout and navigation
- User management
- Roles and permissions
- Dashboard
- Initial settings service
- Seed/setup process for initial administrator

**Exit criteria:** Authorized users can log in, see the correct admin navigation, and perform permitted user-management actions.

### Phase 2 — Pages and Media
- Page CRUD
- Slug generation
- Page status and publishing
- Media library and picker
- Website settings
- Navigation menus
- Basic SEO fields

**Exit criteria:** An administrator can create and publish a page, upload/select media, configure menus, and manage basic site metadata.

### Phase 3 — Section Builder and Public Rendering
- Section registry
- Initial section schemas and validators
- Page section editor
- Reordering and visibility controls
- Public renderer
- Project-specific layout integration
- Authorized draft preview

**Exit criteria:** A page can be assembled from sections in the admin and rendered on the public website without database access in React components.

### Phase 4 — Posts Module
- Module registration/configuration
- Posts CRUD and publishing
- Categories and tags
- Authors
- Public post list/detail
- Article-related sections

**Exit criteria:** Posts module can be enabled/disabled and works without breaking core pages.

### Phase 5 — Additional Modules and Presets
- Services
- Portfolio
- Team
- Testimonials
- FAQ
- Company, News, and Blog presets

**Exit criteria:** Modules are independently navigable, authorized, configurable, and usable in public sections.

### Phase 6 — Hardening and Developer Experience
- Tests and security review
- Activity logs and revisions completion
- Sitemap and robots behavior
- SQLite backup documentation
- Setup/deployment documentation
- Starter project workflow
- Example project/preset validation

**Exit criteria:** A developer unfamiliar with the implementation can create a fresh website from the starter using the documentation.

## 16. Testing Requirements

Write automated tests for critical behavior. At minimum:
- Authentication and admin route protection
- Role/permission enforcement
- Page CRUD and slug collision handling
- Draft/archived pages not publicly accessible
- Media upload validation
- Menu hierarchy validation
- Section schema validation and unknown section fallback
- Module disabled route behavior
- SEO metadata for published content
- Revision creation and restore behavior
- Posts module behavior when enabled

Use the test framework already installed with the Laravel project. Tests must run against SQLite configuration compatible with the application; do not silently rely on another database.

## 17. MVP Definition of Done

The MVP is complete when:

1. The application runs with Laravel, Inertia, React, and SQLite.
2. Authentication and server-enforced roles/permissions work.
3. The admin dashboard uses real data.
4. Pages can be created, edited, previewed, published, archived, and deleted.
5. Media can be uploaded, browsed, selected, and safely managed.
6. Navigation menus can be managed and rendered publicly.
7. Website settings can be managed without exposing secrets.
8. Pages support basic SEO metadata.
9. Pages can be composed from registered sections.
10. The public frontend renders published pages using project-specific React layouts.
11. Modules can be enabled/disabled through configuration, with routes and navigation respecting that state.
12. Critical flows have automated tests.
13. Setup, initial admin creation, local development, and deployment are documented.

## 18. Instructions to the AI Coding Agent

Treat this document as the product and architecture specification.

Before coding:
1. Inspect the existing repository and report its current state.
2. Identify installed versions and dependencies.
3. Identify what already exists; do not overwrite working functionality unnecessarily.
4. Propose a phased implementation plan and list any important assumptions.
5. Start with Phase 0 and Phase 1 unless the user explicitly requests another phase.

While coding:
- Implement one coherent feature slice at a time.
- Follow Laravel and Inertia conventions.
- Keep controllers focused and business logic testable.
- Use server-side validation and authorization.
- Keep modules isolated and section rendering registry-driven.
- Build functional UI; do not leave fake buttons, placeholder actions, or hardcoded dashboard metrics.
- Do not add dependencies without explaining the need.
- Do not silently expand scope.
- Do not create a Laravel package.
- Do not build a complex freeform visual page builder.
- Run relevant tests and fix failures before declaring a phase complete.
- Update documentation when architecture or setup changes.

At the end of each phase, report:
- What was implemented
- Important files and architectural decisions
- Migrations or setup commands required
- Tests run and their results
- Known limitations
- The recommended next phase

**Final instruction:** Favor a small, working, maintainable implementation over a large amount of generated code. The goal is a reusable foundation that makes real website projects faster—not an over-engineered CMS.
