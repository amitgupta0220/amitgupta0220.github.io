import { about, career, contact, hero, projects, skillGroups, techStack } from "./inventory.mjs";
import { expect, squash, test, textOf } from "./helpers.mjs";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#contact")).toBeAttached();
});

const expectAll = (text, wanted) =>
  expect(
    wanted.filter((item) => !text.includes(squash(item))),
    "missing from the page",
  ).toEqual([]);

test("title, hero and about text", async ({ page }) => {
  await expect(page).toHaveTitle(/Amit Gupta/);
  expectAll(await textOf(page.locator(".hero")), hero);
  expectAll(await textOf(page.locator(".hero")), [about]);
});

test("both skill groups with every tool", async ({ page }) => {
  const text = await textOf(page.locator("#stack"));
  for (const [title, tools] of Object.entries(skillGroups)) expectAll(text, [title, ...tools]);
});

test("every career entry", async ({ page }) => {
  expectAll(await textOf(page.locator("#career")), career.flat());
});

test("the home page shows every project", async ({ page }) => {
  expectAll(await textOf(page.locator("#work")), Object.keys(projects));
});

test("every tech stack item", async ({ page }) => {
  const names = await page.locator("#stack li a").evaluateAll((items) => items.map((item) => item.textContent));
  expect(techStack.filter((name) => !names.includes(name))).toEqual([]);
});

test("contact details and social links", async ({ page }) => {
  const section = page.locator("#contact");
  await expect(section.locator(`a[href="mailto:${contact.email}"]`)).toBeAttached();
  expectAll(await textOf(section), [contact.location]);
  for (const href of contact.links) await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached();
});

test("All Works lists every project with its link", async ({ page }) => {
  await page.getByRole("link", { name: "See all works" }).dispatchEvent("click");
  await expect(page.locator(".card").first()).toBeVisible();
  for (const [name, href] of Object.entries(projects)) {
    const card = page.locator(".card").filter({ has: page.getByRole("heading", { name, exact: true }) });
    await expect(card.getByRole("link"), name).toHaveAttribute("href", href);
  }
});

test("each main project says the problem and what was built", async ({ page }) => {
  const showcases = page.locator(".showcase");
  expect(await showcases.count()).toBeGreaterThanOrEqual(6);
  for (const showcase of await showcases.all()) {
    await expect(showcase.getByText("The problem")).toBeAttached();
    await expect(showcase.getByText("What I built")).toBeAttached();
    const image = showcase.locator("img").first();
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  }
});
