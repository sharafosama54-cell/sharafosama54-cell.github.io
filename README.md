# Sharaf AlTibi — Personal Portfolio

A personal portfolio site for **Sharaf Osama AlTibi (Abu Al-Ezz)** covering biotechnology, software, UI/UX design, digital solutions, creative projects and entrepreneurship.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide Icons
**Design:** dark editorial and Swiss grid with a subtle futuristic touch. Charcoal, off-white and muted silver, with one vermilion accent. Dark mode is the default and there's a light mode.

---

## 1. Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install       # once
npm run dev       # local dev server → http://localhost:5173
npm run build     # type-check + production build into /dist
npm run preview   # serve the production build locally
```

---

## 2. Edit your content (no component changes needed)

All text and data live in **`src/content/`**:

| File | What it controls |
|---|---|
| `site.ts` | Name, tagline, intro, portrait, location, availability, contact links, About text, vision, interests, values |
| `skills.ts` | The six expertise groups and their focus areas |
| `projects.ts` | Featured projects (the main gallery) |
| `journey.ts` | Experience & journey timeline |
| `achievements.ts` | Certificates, courses and awards |
| `types.ts` | The shape of every item (read this for the available fields) |

### Placeholders, honestly labelled
- **Projects** are starter *concepts* with `sample: true`. The site shows them with a **Sample** badge so they never pass as finished work. Replace them with real projects, or delete them.
- **Journey** and **Achievements** entries are templates marked `draft: true` and labelled **Template**. Replace the text and remove `draft: true`.
- Before you publish, set `showDrafts: false` in `site.ts` to hide any templates you haven't replaced. An empty section then shows a short "coming soon" message.
- While you run `npm run dev`, dashed orange **dev** notes point out anything not set yet (photo, contact links). They never appear in the production build.

### Add your portrait
1. Put an image in `public/images/`, e.g. `public/images/portrait.webp` (portrait ratio ~3:4, about 900×1200, WebP).
2. In `site.ts` set `photo: '/images/portrait.webp'`.
Until then the hero shows a typographic monogram.

### Add a project
Copy an entry in `projects.ts` and fill in:
```ts
{
  slug: 'my-project',               // unique; also the share link: /#project/my-project
  title: 'My Project',
  summary: 'One or two sentences for the card.',
  description: ['Paragraph 1', 'Paragraph 2'],
  category: 'Software',             // Biotechnology | Software | UI/UX | Digital Solutions | Creative | Entrepreneurship
  tech: ['React', 'TypeScript'],
  status: 'completed',              // concept | in-progress | completed
  year: '2026',
  role: 'Design & development',
  highlights: ['Something measurable'],
  cover: '/images/projects/my-project.webp',  // optional; otherwise generated artwork (art: 'helix' | 'grid' | 'orbit' | 'wave' | 'cells' | 'type')
  links: { live: 'https://…', repo: 'https://github.com/…', caseStudy: 'https://…' },
}
```
- **View Project** opens a detail panel, and the panel can be linked to directly.
- **Live Demo** only appears when `links.live` is set.
- The category filters are built from your projects automatically.

### Add a certificate
Put the image in `public/images/certificates/` and add it to `achievements.ts` with `image` (and `url` for a verification link).

### Contact details
In `site.ts` → `contact`. Anything left as `null` is hidden on the live site:
```ts
email: 'you@example.com',
linkedin: 'https://www.linkedin.com/in/…',
github: 'https://github.com/…',
whatsapp: '9627XXXXXXXX',       // international format, digits only
formEndpoint: null,             // optional form service URL
```
**Contact form:** with a `formEndpoint` (for example a free [Formspree](https://formspree.io) form URL) messages are sent straight to your inbox. Without one, the form opens the visitor's email app addressed to `email`. The form has validation and a hidden anti-spam field.

### Colours & fonts
- Colours are CSS variables at the top of `src/index.css` (`--bg`, `--fg`, `--muted`, `--accent`, …), one set for dark and one for light.
- Fonts are self-hosted through Fontsource (Space Grotesk for display, Inter for body, JetBrains Mono for labels). They're imported in `src/main.tsx` and mapped in `tailwind.config.ts`.

---

### Languages (English / العربية)

The **ع / EN** button in the navbar switches language; the choice is remembered and the whole layout flips to right-to-left.

- Interface text (buttons, section titles, form messages): `src/i18n/strings.ts`
- Arabic versions of your content: `src/content/ar.ts` — skills by `id`, projects by `slug`, journey and achievements **in the same order** as their English files. Any field you leave out falls back to English

### Portrait

- `site.photo` — the original photo
- `site.photoCutout` — the same photo with a transparent background (`public/images/portrait-cutout.webp`), shown on the site's designed backdrop. Set it to `null` to show the original instead

## 3. Project structure

```
src/
  content/            ← your data (edit here)
  components/
    layout/           Navbar, Footer, Loader, ScrollProgress
    sections/         Hero, About, Skills, Projects, ProjectModal, Journey, Achievements, Contact
    ui/               Button (magnetic), Reveal, SplitText, SectionHeader, EmptyState, DevNote
    visuals/          HelixField (hero canvas), ProjectArt (generated previews), Portrait
  hooks/              useTheme, useActiveSection, useScrollLock
  lib/                utilities, labels, social link builder
public/               favicon, OG image, robots.txt, your images
```

---

## 4. Motion & accessibility
- Loading curtain, word-by-word headline reveals, scroll reveals, subtle parallax, a magnetic button pull, project card tilt, a scroll-linked timeline and an interactive DNA-helix background.
- **Reduced motion is respected everywhere.** Framer Motion runs in `reducedMotion="user"`, the canvas draws a single still frame, and the marquee and spin animations stop.
- Semantic landmarks, a skip link, labelled controls, keyboard-accessible menu and dialog (Esc closes it and focus stays inside), visible focus rings and `aria-live` form feedback.
- The canvas pauses when it's off-screen, the device pixel ratio is capped at 2, and images lazy-load.

---

## 5. Deploy

The build is static: deploy the `dist/` folder anywhere.

- **Vercel / Netlify:** import the repository. Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** run `npm run build`, then publish `dist/`. If the site lives at `username.github.io/repo/`, add `base: '/repo/'` to `vite.config.ts`.

**Before you publish, check:**
- [ ] `showDrafts: false` in `site.ts`, or all templates replaced
- [ ] Sample projects replaced or removed
- [ ] Portrait and contact details added
- [ ] `site.url` set, and `<title>` / meta description in `index.html` reviewed
- [ ] For the best social previews, export `public/og-image.svg` to a 1200×630 **PNG** and point `og:image` in `index.html` at it, using the full URL
