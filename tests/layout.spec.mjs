import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./helpers.mjs";

const open = async (page, name) => {
  await page.goto("/");
  await expect(page.locator("#contact")).toBeAttached();
  if (name === "All Works") await page.getByRole("link", { name: "See All Works" }).dispatchEvent("click");
  if (name === "Play") await page.getByRole("link", { name: "Play With Me" }).dispatchEvent("click");
  const marker = { Home: "#contact", "All Works": ".myworks-card", Play: ".chess-board" }[name];
  await expect(page.locator(marker).first()).toBeAttached();
};

for (const name of ["Home", "All Works", "Play"]) {
  for (const width of [360, 768, 1440]) {
    test(`${name} has no sideways scrolling at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await open(page, name);
      const extra = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      await expect.poll(extra).toBeLessThanOrEqual(0);
    });
  }
}

test("on a phone the photo is shown", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "Home");
  await expect(page.locator(".mobile-photo img")).toBeVisible();
});

// Problems the current design already has, per page. New kinds of problem fail.
// Shrink these lists as they are fixed.
const KNOWN = { Home: ["label-content-name-mismatch"], "All Works": ["label-content-name-mismatch"], Play: [] };

for (const [name, known] of Object.entries(KNOWN)) {
  test(`${name}: no new serious accessibility problems`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, name);
    await page.waitForTimeout(3000); // let the intro animation finish
    const { violations } = await new AxeBuilder({ page }).analyze();
    const serious = violations.filter((v) => ["serious", "critical"].includes(v.impact) && !known.includes(v.id));
    expect(serious.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].target}`)).toEqual([]);
  });
}
