import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "./helpers.mjs";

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

for (const path of ["/myworks", "/play"]) {
  // Known bug: GitHub Pages has no file at this address. Delete `.fail` once it is fixed.
  test.fail(`opening ${path} directly shows the page`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("link", { name: "Back to Home" })).toBeVisible({ timeout: 5_000 });
  });
}
