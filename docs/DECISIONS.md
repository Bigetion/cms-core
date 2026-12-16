# CoreCMS Decisions

## Technology
- Laravel 13.46 is the initial framework baseline.
- React 19 and Inertia.js 3 provide the server/client bridge.
- SQLite is the initial database.
- The default Laravel Tailwind dependency was removed because no UI component or CSS framework is required by the baseline.

## Assumptions
- The repository started empty apart from the specification documents.
- No existing application conventions existed to preserve.
- The first implementation will follow Laravel conventions and keep reusable boundaries small.

## UI/UX tooling
- UI/UX Pro Max was installed only as a workspace design skill in `.agents/skills`, not as an application dependency.
- Laravel Boost was installed as development tooling and generated local Laravel/Inertia guidance.
- The CMS admin uses a dense, light, Minimalist/Swiss visual direction with enterprise-blue tokens.
- The SentraGuard public website uses a bright security-blue and green conversion direction with restrained motion.
- No Tailwind, shadcn, icon package, GSAP dependency, or UI component library was added merely from skill recommendations.
- Public rich text is initially rendered as escaped plain text; HTML sanitization remains required before enabling a rich-text editor.

## Admin UI redesign
- The initial empty-looking admin interface was replaced with a dense, enterprise-style layout.
- The CoreCMS admin uses a fixed 248px desktop sidebar, sticky top bar, clear active navigation state, compact KPI cards, and structured tables.
- Mobile navigation uses a slide-out sidebar with a backdrop and keyboard-visible focus states.
- UI changes stay in React/CSS and do not introduce a component library or CSS framework dependency.

## Modern component system
- CoreCMS now uses Tailwind CSS, shadcn-style React primitives, Radix UI primitives, Lucide icons, CVA variants, and tailwind-merge utilities.
- Shared components are stored in `resources/js/Components/UI`.
- The component system applies to Dashboard, Login, Pages, Media, Menus, Settings, Users, and shared admin shell.
- Radix primitives provide accessible dropdown and checkbox behavior; native selects remain acceptable for simple server-backed forms.
- Tailwind and the component libraries are application dependencies because the user explicitly selected a modern component-library approach.

## SentraGuard demo
- SentraGuard is a legacy, fictional project profile and must never be presented as a real customer or real security claim.
- SentraGuard/CCTV content is not a CoreCMS default and must only be seeded when that project profile is explicitly selected.
- Package records are stored in SQLite and rendered by the public Laravel/Inertia application.
- WhatsApp numbers and message templates are settings/configuration data, not hardcoded React values.
- Active promotions are calculated server-side from configured start/end timestamps.
- Public package routes return 404 for draft or archived packages.
