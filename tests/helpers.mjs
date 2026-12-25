import { test as base, expect } from "@playwright/test";
import { BASE_URL } from "./settings.mjs";

// Vercel's analytics scripts only exist when Vercel hosts the site.
const EXPECTED_MISSING = /\/_vercel\//;

// Known bug: GitHub Pages has no file at these addresses. Empty this once it is fixed.
export const KNOWN_MISSING_PAGES = ["/myworks", "/play"];
const isKnownMissing = (url) => KNOWN_MISSING_PAGES.includes(new URL(url).pathname);

// Every test gets no outside network, and fails on a script error or a missing file.
export const test = base.extend({
  problems: [
    async ({ page }, use) => {
      const problems = [];
      await page.route(
        (url) => url.origin !== BASE_URL && url.protocol.startsWith("http"),
        (route) => route.abort(),
      );
      page.on("pageerror", (error) => problems.push(`script error: ${error.message}`));
      page.on("response", (response) => {
        const url = response.url();
        if (response.status() >= 400 && url.startsWith(BASE_URL) && !isKnownMissing(url) && !EXPECTED_MISSING.test(url)) {
          problems.push(`${response.status()} ${url}`);
        }
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

// The intro animation splits words into many elements, so compare without spaces.
export const squash = (text) => text.replace(/\s+/g, "").toLowerCase();

export const textOf = async (locator) => squash((await locator.allTextContents()).join(" "));
