# CoreCMS Implementation Plan

## Baseline
- Build Laravel 13 application with React 19, Inertia.js 3, and SQLite.
- Preserve both specification documents as source requirements.
- Do not introduce Tailwind or a component library into the foundation.

## Delivery phases
1. Phase 0: repository audit, toolchain, Inertia baseline, and SQLite verification.
2. Phase 1: authentication, admin layout, users, roles, permissions, and dashboard.
3. Phase 2: pages, media, menus, settings, SEO, revisions, and public rendering.
4. Phase 3: section registry, editor, validation, reordering, preview, and renderer.
5. Phase 4: reusable modules, configuration, disabled-route enforcement, and public routes.
6. Phase 5: optional project-specific module, only when requested by the active project.
7. Phase 6: end-to-end website example for a user-selected project profile, maintained outside the CoreCMS baseline.
8. Phase 7: security, test matrix, build, documentation, backup, and deployment.

## Completion rule
No phase is complete until relevant tests pass and the required database-to-Inertia-to-React workflow is verified.
