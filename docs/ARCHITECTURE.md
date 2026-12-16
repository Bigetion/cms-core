# CoreCMS Architecture

CoreCMS is a modular monolith. Laravel owns routing, authorization, validation, persistence, and public data retrieval. React renders Inertia pages and does not access the database.

## Layers
- Core: authentication, users, roles, pages, media, menus, settings, SEO, revisions, and activity logs.
- Reusable modules: posts, services, portfolio, team, testimonials, FAQ.
- Project modules: domain-specific capabilities selected for a project, such as travel packages or village administration.
- Presentation: project layouts and public React components.

## Initial boundaries
- One website per installation.
- SQLite first.
- Controlled section registry.
- Configuration-based module activation and explicit project profiles.
- `DatabaseSeeder` seeds CoreCMS plus only the seeder registered for the active profile; optional module data is never seeded globally.
- `CMS_PROJECT_PROFILE=blank` seeds CoreCMS only. To add a project, register its seeder in `config/cms.php` and select that profile explicitly.
- Profiles control what gets seeded; they do not delete data already in a database. Give each website its own database and use a fresh database when starting a new project.
- Project-specific routes, permissions, navigation, and presentation must not become CoreCMS defaults.
- No REST API or secondary backend.
