import { test, expect } from "@playwright/test";

test("loads three.js + Rapier, starts a run, no page errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/");
  await expect(page).toHaveTitle(/Candor/);
  const play = page.locator("#play");
  await expect(play).toBeEnabled({ timeout: 60_000 }); // CDN modules + Rapier WASM loaded
  await expect(page.locator("#err")).toHaveText("");
  await page.screenshot({ path: "test-results/menu.png" });
  await play.click();
  await expect(page.locator("#hud")).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(3000); // let a few physics/render frames run
  await page.screenshot({ path: "test-results/in-game.png" });
  expect(errors.filter((e) => !/pointer ?lock/i.test(e))).toEqual([]);
});
