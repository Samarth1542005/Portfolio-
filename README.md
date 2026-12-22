# Samarth Raut · AI & Data Science

An interactive scrapbook for prospective clients. Visitors can swipe or drag real project photos, open enlarged screenshots, and match the work to their own project in the Work with me notebook. The case studies pair screenshots from the live sites with stack details, implementation notes, diagrams, demo links and source code.

## Development

Use Node.js 22 and npm in the project root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No secrets or additional services are required.

### Verification and production preview

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

If the dev server is running, use `npm start -- --port 3100`. Run `npm run format` for Prettier. Content tests cover unique project routes, packaged screenshots, stack relationships, HTTPS links and the public PDF. Verify external account access, keyboard navigation, screenshots, contact links and responsive layouts before release.

## Design and architecture

Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, Motion and Lucide. The page uses a paper and ink palette, serif headlines, cut-paper photography and handwritten annotations. Newsreader, Caveat, Inter and JetBrains Mono are self-hosted. Screen-size-specific layouts keep the project previews readable. Motion respects reduced-motion preferences.

- `app/` contains the landing page, global styles, layout, metadata and shared case study route at `/projects/[slug]`.
- `components/` holds the navigation, project previews, skill filters, art, GitHub activity and contact controls.
- `data/profile.ts` supplies contact information, social profiles, résumé highlights, education, internship projects and achievements. Update time-sensitive figures here. Edit the services array and enquiry helper to change client examples and prefilled email drafts. Email links use the visitor’s configured mail app. No form data is sent automatically. Update the paper ticket in `components/Art.tsx` and the decorative postmark in `components/Stamp.tsx` if changing the college or graduation year.
- `data/projects.ts` defines projects and skill categories. Add a Project with a unique slug, secure links, description, architecture stages, notes, a cover screenshot and a photos array of additional screenshots with unique paths, labels and alt descriptions. Place 3:2 screenshots in `public/work/`. Project routes and sitemap entries are generated from this list. Match skill names to project or internship stack entries to enable interactive filtering.
- `public/resume.pdf` is a public copy of the supplied résumé with the phone number and private Drive link removed. The email address, LinkedIn, GitHub, demo and NexFellow links are retained. Review replacements for private information before updating this file.
- `public/samarth.webp` is a WebP copy of the supplied portrait. The screenshots in `public/work/` capture the public landing pages. They are static and may differ from later versions of those sites.
- The hero collage combines the supplied portrait, a traced SVG mask and print pattern in `components/Art.tsx`, and an illustration of Shaniwar Wada in `public/pune.webp`. The artwork, paper ticket and postmark are decorative. The SR monogram is an original graphic. If the portrait changes, retrace the silhouette and update `app/opengraph-image.png`. Global colors and spacing live in `app/globals.css`. Fonts load in `app/layout.tsx`. Newsreader is bundled in `app/fonts/` with its SIL license and the optical size fixed at 72 to reduce download size.

The GitHub panel requests the four most recently updated public repositories for the configured username through the unauthenticated GitHub API. Successful responses are cached in memory for ten minutes. Empty, failed, rate-limited or timed-out requests leave the rest of the site usable. Email copying requires HTTPS or localhost and falls back to manual selection.

## Deployment

Run the checks above, then import the GitHub repository into Netlify. Select `main`, use Node 22 and keep the detected Next.js settings. No manual environment variables are required. The site uses Netlify’s production `URL` or Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` unless `profile.site` overrides it. Without an origin, canonical URLs are omitted, the sitemap has no entries and social image URLs use localhost. Rebuild after domain changes. Check both case studies, the social preview, résumé, `/robots.txt` and `/sitemap.xml` on preview before promoting.

## Artwork

The built-in image generation tool supplied the Pune architectural illustration. Its prompt follows.

> An intricate hand-drawn vintage engraving of Shaniwar Wada fort gate in Pune, Maharashtra, India, with spreading banyan trees at the base, hills of the Western Ghats faintly across the background and a handful of very small birds. Wide panoramic 3:1 ink illustration for a travel journal. Old Indian postage stamp aesthetic. Entirely monochrome black pen-and-ink finely cross-hatched architectural drawing on pure white paper (#ffffff) with irregular organic edges fading into completely white around all sides, no frame, no words, no lettering, no label, no stamp edge or decoration. Sparse fine lines, some graphic black shadows. Front-facing low fort wall with its arched historic wooden door and iconic ornate two-storey Maratha wooden gallery pavilion and arches ABOVE the gateway, prominently visible at the RIGHT THIRD of the composition. Trees and length of low walls continue to the left, smaller fort bastion at far left. Lots of blank WHITE unmarked sky. No tall modern skyline. No people, no vehicles. Elegantly imperfect artisan copperplate etching, detailed, tactile, authentic vintage print. Strong iconic silhouette. Keep full building including base visible, no cropping.
