import { expect, test } from "./helpers.mjs";

const openPlay = async (page) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Play chess with me" }).dispatchEvent("click");
  await expect(page.locator(".chess-board")).toBeVisible();
};

test("the board has 64 squares and a pawn can move", async ({ page }) => {
  await openPlay(page);
  const squares = page.locator(".chess-square");
  await expect(squares).toHaveCount(64);
  await squares.nth(52).click(); // e2, with white at the bottom
  await squares.nth(36).click(); // e4
  await expect(page.locator(".move-white").first()).toHaveText("e4");
});

const ask = async (page, text) => {
  await page.locator(".chat-input").fill(text);
  await page.locator(".chat-send-btn").click();
};

test("chat shows the reply from the chat service (stand-in)", async ({ page }) => {
  await openPlay(page);
  await page.route("**/api/chat", (route) =>
    route.fulfill({ json: { choices: [{ message: { content: "Stand-in reply" } }] } }),
  );
  await ask(page, "hello");
  await expect(page.locator(".chat-message.assistant").last()).toContainText("Stand-in reply");
});

test("chat apologises when the service fails", async ({ page }) => {
  await openPlay(page);
  await page.route("**/api/chat", (route) => route.fulfill({ status: 200, body: "not json" }));
  await ask(page, "hello");
  await expect(page.locator(".chat-message.assistant").last()).toContainText("connection issues");
});
