# zulfiqarali.dev

Personal website of Zulfiqar Ali, redesigned as **Basecamp**: a low-poly 3D mountain climb where scrolling moves the camera from the valley at dawn to the summit at night, with each career step as a camp along the route.

## Stack

- [Astro](https://astro.build) (static output, great SEO and fast first paint)
- [React Three Fiber](https://r3f.docs.pmnd.rs) + [Three.js](https://threejs.org) for the 3D scene (loaded as a client-only island)
- [Tailwind CSS](https://tailwindcss.com) v4
- Deployed on Netlify (`netlify.toml`)

## Editing content

All text lives in `src/data/profile.ts`: bio, experience ("climb"), skills ("gear"), projects ("routes") and social links. Items marked `TODO` or "Placeholder" still need real content.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + build to dist/
npm run preview
```

## Notes

- The scene uses lighter geometry and a lower pixel ratio on phones.
- `prefers-reduced-motion` disables camera easing and mouse parallax.
- Without WebGL, the page falls back to a static gradient sky.
