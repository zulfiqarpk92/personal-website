# zulfiqarali.dev

Zulfiqar Ali’s personal site. Astro renders the page as static HTML with locally hosted fonts, an illustrated Islamabad skyline, and optional ambient audio. All sections and links work without JavaScript. JavaScript enhances the mobile menu, active section, landscape viewer and sound toggle.

## Local development

Use Node 22.23.4 or later. The redesign was tested on Node 26.14.0.

- `npm ci` installs the locked dependencies.
- `npm run dev` runs the development server.
- `npm run build` runs Astro’s type checker and generates the site in `dist/`.
- `npm run preview` serves the latest build locally.

Netlify uses the build and publish settings in `netlify.toml`.

## Editing the site

- Update the bio, social profiles, career history, projects and skills in `src/data/profile.ts`. Keep jobs in chronological order. The page shows the most recent role first.
- Edit the layout in `src/pages/index.astro` and the components in `src/components/`. The styles live in `src/styles/`.
- The generated rooftop illustrations in `public/images/` share one composition so the lantern can switch between sunset and night. The landscape viewer also includes the original Karakoram artwork. The portrait is the existing profile photo.
- The three project illustrations share one sprite sheet, `public/images/projects.webp`. Each takes up one third of the image width.
- `src/sound.ts` creates a soft wind sound and tones through Web Audio only after a visitor turns sound on.
