# CoreCMS Implementation Status

## Phase 0 — Repository audit and technical baseline

**Status:** Complete

### Implemented
- Laravel application initialized.
- React and Inertia server/client dependencies installed.
- SQLite selected and database file created.
- Inertia middleware and root Blade template configured.
- Initial React Inertia page renders the CoreCMS baseline.

### Database
- SQLite migration baseline executed successfully.

### Verification
- Laravel environment reports PHP 8.5.12, Laravel 13.46.0, and SQLite.
- Database migrations completed successfully.

### Remaining
- Complete authorization test edge cases and Phase 1 integration polish.

## Phase 1 — Core foundation

**Status:** Complete

### Implemented
- Login/logout with inactive-user protection and login throttling.
- Super Admin, Administrator, Editor, and Author roles.
- Granular permissions and server-side route authorization.
- Responsive admin shell and dashboard.
- Database-backed dashboard metrics and recent users.
- User listing and create/delete workflows.

### Database
- `roles`
- `permissions`
- `permission_role`
- `role_id` and `active` added to `users`

### Verification
- Baseline Inertia test: passed.
- Admin foundation tests: 4 passed.
- Production frontend build: passed.

### Recommended next phase
Phase 2 — pages, media, menus, settings, SEO, revisions, and public rendering.

## Phase 2 — Core content management

**Status:** Complete

### Implemented
- Page CRUD, slug collision handling, draft/published/archived lifecycle, and public slug rendering.
- Draft and unpublished route protection.
- Page revision creation and restore.
- Media upload validation, metadata, browsing, and reference-safe deletion.
- Navigation menu and menu-item persistence with nested-parent depth limits.
- Structured website settings.
- Basic public SEO fields stored with pages.
- Admin pages for pages, media, menus, and settings.

### Database
- `pages`
- `page_revisions`
- `media`
- `menus`
- `menu_items`
- `settings`

### Verification
- Page management tests: 5 passed.
- Admin foundation tests: 4 passed.
- Baseline Inertia test: passed.
- Production frontend build: passed.
- PHP formatting: passed.

### Known limitations
- Section builder and project-specific section registry are not implemented yet.
- Rich-text HTML sanitization remains pending.
- Menu creation, item deletion, and internal/custom links are available, but menu updates, item reordering, and nested-item creation are not exposed in the admin UI. Project-specific public layouts may use template-defined navigation rather than saved menu locations.
- Activity log core screen is pending.

### Recommended next phase
Phase 3 — registry-driven section builder and public section rendering.

## Phase 3 — Section builder

**Status:** Complete

### Implemented
- Server-side section registry with stable type identifiers and metadata.
- Initial Hero, Rich Text, Image and Text, Feature Grid, and CTA definitions.
- Stable instance ID generation and server normalization.
- Unknown section types are ignored safely.
- Admin add/edit/remove/reorder/enable-disable section workflow.
- Public React section registry and registered-section rendering.

### Database
- Existing `pages.sections` JSON column stores normalized section instances.

### Verification
- Section registry tests: 4 passed.
- Page management regression tests: 5 passed.
- Production frontend build: passed.
- Laravel Pint: passed.
- Local server: HTTP 200 at `http://127.0.0.1:8000`.

### Known limitations
- Rich-text HTML sanitization is pending.
- Section media picking is not connected to the media library UI yet.
- More module-specific sections will be added in later phases.

### Recommended next phase
Phase 4 — reusable domain modules and module activation boundaries.

## UI redesign checkpoint

**Status:** Complete

### Implemented
- Replaced the skeletal admin appearance with the CoreCMS dense enterprise dashboard style.
- Added a branded 248px sidebar, active navigation states, sticky top bar, page heading, KPI cards, and structured table panel.
- Added a mobile slide-out sidebar, backdrop, visible focus states, and reduced-motion handling.
- Removed the previous no-hierarchy admin composition and large empty visual gaps.

### Verification
- Production frontend build: passed.
- Complete Laravel suite: 16 tests passed.
- Browser dashboard: loaded and screenshot-verified.

## Modern component-system checkpoint

**Status:** Complete

### Implemented
- Installed Tailwind CSS and the React component foundation.
- Added shadcn-style Button, Card, Badge, Input, Textarea, Label, Checkbox, Table, Avatar, Dropdown Menu, and Separator components.
- Added Radix primitives and Lucide icons for accessible interaction and consistent iconography.
- Modernized the login, dashboard, pages, media, menus, settings, users, and admin shell surfaces.

### Verification
- Production build: passed.
- Complete Laravel suite: 16 tests passed.
- Browser menus page: loaded with modern components and no visible runtime error.

## Project isolation and optional modules

- The initial CCTV package implementation was a demo, not a CoreCMS capability. Its admin CRUD, permission, models, routes, seed records, and database tables are removed from the core baseline.
- The removal migration drops demo data; rolling it back restores empty tables, not sample records.
- `DatabaseSeeder` uses an explicit project profile. The generic `blank` profile seeds CoreCMS only; project profiles must register their own seeder.
- Optional modules default to disabled. Their routes, navigation, permissions, and seed content are enabled only by explicit configuration.
- Profiles do not delete data already stored in a database. Each website should use its own database.
