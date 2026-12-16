# CoreCMS Architecture

CoreCMS is a modular monolith. Laravel owns routing, authorization, validation, persistence, and public data retrieval. React renders Inertia pages and does not access the database.

## Layers
- Core: authentication, users, roles, pages, media, menus, settings, SEO, revisions, and activity logs.
- Reusable modules: posts, services, portfolio, team, testimonials, FAQ.
- Project modules: CCTV-specific packages, catalog, sections, and presentation.
- Presentation: project layouts and public React components.

## Initial boundaries
- One website per installation.
- SQLite first.
- Controlled section registry.
- Configuration-based module activation.
- No REST API or secondary backend.
