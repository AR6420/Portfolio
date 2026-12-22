# Portfolio

The source of [ar6420.github.io/Portfolio](https://ar6420.github.io/Portfolio/), a static Next.js site.

- **Words and numbers:** `src/lib/content.ts` holds all of them. Edit that file to update the page.
- **Résumé:** replace `public/AdarshBalanolla_RESUME.pdf` and keep the file name.
- **Look:** `src/app/globals.css`.
- **Opening light ring:** `src/lib/prismField.ts`, with a still image for browsers without WebGL.
- **Wave drawing:** `src/lib/convergence.ts` calculates the lines.

```bash
npm ci
npm run dev     # local preview
npm run build   # static site in out/
```

Every push to `master` builds and publishes the site through GitHub Actions.
