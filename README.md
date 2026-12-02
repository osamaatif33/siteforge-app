# SiteForge

Arabic-first website builder (demo build). Express + PostgreSQL + GrapesJS editor.

Real: signup/login, templates (5), drag-drop editor, save, publish to /s/<slug>, template switching, products, WhatsApp order buttons.
Plans enforced: starter (1 site, no store, platform badge), pro (5 sites, 100 products), business (unlimited). Upgrading is a demo (no charge).
Mocked: payments (demo checkout only), no email sending, no custom domains.

Run locally: `cd server && npm install && npm start` (in-memory DB if DATABASE_URL is empty), open http://localhost:3000
Deploy: Render Blueprint (render.yaml) with a free web service + free PostgreSQL.
