import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, KNOWN_MISSING_PAGES, test } from "./helpers.mjs";

const publicDir = join(import.meta.dirname, "..", "public");

test("every file named in the source exists in public/", () => {
  const source = ["config.ts", "components/TechStackNew.tsx", "components/Landing.tsx"]
    .map((file) => readFileSync(join(import.meta.dirname, "..", "src", file), "utf8"))
    .join("\n");
  const paths = [...source.matchAll(/["'](\/(?:images|video|models|fonts)\/[^"'#?]+)/g)].map((m) => m[1]);
  expect(paths.length).toBeGreaterThan(5);
  expect(paths.filter((path) => !existsSync(join(publicDir, path)))).toEqual([]);
});

test("links: https or mail, new tabs are safe, anchors have targets", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#contact")).toBeAttached();
  const links = await page
    .locator("a[href]")
    .evaluateAll((anchors) => anchors.map((a) => ({ href: a.getAttribute("href"), target: a.target, rel: a.rel })));
  expect(links.length).toBeGreaterThan(20);
  for (const { href, target, rel } of links) {
    expect(href, "link scheme").toMatch(/^(https:\/\/|mailto:|\/|#)/);
    if (target === "_blank") expect(rel, href).toContain("noopener");
    if (href.startsWith("#")) await expect(page.locator(href), href).toBeAttached();
  }
});

test("every picture on All Works loads", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See All Works" }).dispatchEvent("click");
  const images = page.locator(".myworks-card img");
  await expect(images.first()).toBeVisible();
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

for (const path of KNOWN_MISSING_PAGES) {
  // Passes only while the address is still a 404, so no other failure can hide behind it.
  test(`known bug: opening ${path} directly is a 404`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response.status()).toBe(404);
  });
}
