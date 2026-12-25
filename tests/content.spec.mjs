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
  expectAll(await textOf(page.locator("#landingDiv")), hero);
  expectAll(await textOf(page.locator("#about")), [about]);
});

test("both skill groups with every tool", async ({ page }) => {
  const text = await textOf(page.locator(".whatIDO"));
  for (const [title, tools] of Object.entries(skillGroups)) expectAll(text, [title, ...tools]);
});

test("every career entry", async ({ page }) => {
  expectAll(await textOf(page.locator(".career-section")), career.flat());
});

test("the home page shows at least five projects", async ({ page }) => {
  expect(await page.locator("#work .work-project-link").count()).toBeGreaterThanOrEqual(5);
});

test("every tech stack item", async ({ page }) => {
  const names = await page.locator(".techstack-item").evaluateAll((items) => items.map((item) => item.title));
  expect(techStack.filter((name) => !names.includes(name))).toEqual([]);
});

test("contact details and social links", async ({ page }) => {
  const section = page.locator("#contact");
  await expect(section.locator(`a[href="mailto:${contact.email}"]`)).toBeAttached();
  expectAll(await textOf(section), [contact.location]);
  for (const href of contact.links) await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached();
});

test("All Works lists every project with its link", async ({ page }) => {
  await page.getByRole("link", { name: "See All Works" }).dispatchEvent("click");
  await expect(page.locator(".myworks-card").first()).toBeVisible();
  for (const [name, href] of Object.entries(projects)) {
    const card = page.locator(".myworks-card").filter({ has: page.getByRole("heading", { name, exact: true }) });
    await expect(card, name).toHaveAttribute("href", href);
  }
});
