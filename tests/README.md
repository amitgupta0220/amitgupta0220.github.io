# Tests

They check the built site the way a visitor gets it, so that a change or a redesign
cannot quietly lose content or break a page.

```
npm ci
npx playwright install chromium   # once; or set CHROME_PATH to an installed Chrome
npm run build
npm test
```

| File | Checks |
| --- | --- |
| `content.spec.mjs` | every section, project, job, skill and link listed in `inventory.mjs` |
| `links.spec.mjs` | files, pictures, anchors, safe new-tab links, direct page addresses |
| `play.spec.mjs` | chess moves, chat replies and chat errors (the chat service is a stand-in) |
| `layout.spec.mjs` | phone, tablet and desktop widths, accessibility |

- `pages-server.mjs` answers like GitHub Pages does, including the 404s.
- No test uses the outside network, so it does not check that other websites are up.
- `KNOWN_MISSING_PAGES` in `helpers.mjs` lists addresses that are still a 404. Remove one once it is fixed.
- `KNOWN` in `layout.spec.mjs` lists accessibility problems the site already has.
- A new design may change class names. Update the selectors, but keep `inventory.mjs`.

GitHub runs the tests on pull requests and branches. A push to `main` deploys only if they pass.

Author: Amit Gupta. Co-author: Claude.
