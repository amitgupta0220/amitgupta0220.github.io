# itsamitgupta.com

My portfolio: React, TypeScript and Vite, hosted on GitHub Pages.

```
npm ci
npm run dev        # work on it
npm run build      # build into dist/
npm test           # after a build; see tests/README.md
```

## Change what it says

Almost everything is in `src/config.ts`: text, jobs, projects and tech stack.

- New project: add it to `projects` with a 700×700 picture in `public/images/`. The first one is
  shown large. Leave `link` empty while the code is private.
- Resume: put the PDF in `public/` and set `resume` to its path, for example `/resume.pdf`.
- A new page address also goes in `PAGES` in `vite.config.ts`, so that opening it directly works.

A push to `main` runs the tests and then deploys.

Author: Amit Gupta. Co-author: Claude.
