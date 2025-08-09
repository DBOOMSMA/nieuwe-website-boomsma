# Persoonlijke site + Decap CMS (korenblauw)

Next.js (pages router) + Markdown-bestanden beheerd via **Decap CMS** (voorheen Netlify CMS) met klassieke typografie en korenblauwe stijl.

## Snel starten (lokaal)
1. Installeer Node 18+.
2. `npm install`
3. `npm run dev` → open http://localhost:3000
4. Content staat in `content/posts/` (Markdown).

## Publiceren met CMS (aanrader: Netlify)
Decap CMS werkt het makkelijkst met **Netlify Identity + Git Gateway**.

1. Push deze map naar een nieuwe GitHub-repo (bv. `diederik-site`).
2. Maak een site op https://app.netlify.com → **New site from Git** → koppel je repo.
3. Build settings: Framework **Next.js**, Build command `npm run build`, Publish directory `.next` (Netlify detecteert dit meestal).
4. Ga naar **Site settings → Identity**: Enable Identity.
5. In **Identity → Registration**: Invite only (aanbevolen). Nodig jezelf uit met je e‑mail.
6. In **Identity → Services**: Enable **Git Gateway**.
7. Ga naar `https://<jouw-site>.netlify.app/admin` → log in met de uitnodiging. Je kunt nu posts aanmaken, bewerken en publiceren.
8. Nieuwe/gewijzigde posts worden als Markdown-bestanden opgeslagen in `content/posts/` in je repo (via PR/workflow). Publiceer ze via het CMS.

## Structuur
- `content/posts/` — Markdown met frontmatter (`title,date,type,tags,excerpt,body`)
- `pages/index.js` — overzicht met zoek & filters
- `pages/posts/[slug].js` — artikelpagina
- `public/admin/` — Decap CMS (`index.html` & `config.yml`)
- `styles/globals.css` — klassieke stijl met korenblauw
- `lib/posts.js` — helpers (frontmatter + Markdown → HTML)

## Aanpassen
- Site-naam/bio: `pages/index.js`
- Kleur/typografie: `styles/globals.css` (korenblauw = `#6495ED`)
- CMS velden: `public/admin/config.yml`

## Tip
Wil je liever Vercel? Dat kan, maar voor Decap CMS op Vercel heb je een aparte OAuth proxy nodig. Netlify + Git Gateway is het eenvoudigst.
