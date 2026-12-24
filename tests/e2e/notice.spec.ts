import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "./a11y";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test.describe("portfolio notice", () => {
  test("shows once per visit, then stays in the footer", async ({ page }) => {
    await page.goto("/");
    const notice = page.getByRole("dialog", { name: "This is a portfolio project" });
    await expect(notice).toBeVisible();
    await expect(notice.getByRole("link", { name: "View my portfolio" })).toHaveAttribute(
      "href",
      "https://youssefabotaleb20.github.io/Portfolio/",
    );
    await expectNoA11yViolations(page);

    await notice.getByRole("button", { name: "Explore the demo" }).click();
    await expect(notice).toBeHidden();
    await expect(page.getByText("A portfolio project by")).toBeVisible();

    await page.reload();
    await page.waitForTimeout(1000);
    await expect(notice).toBeHidden();
  });

  test("closes with Escape", async ({ page }) => {
    await page.goto("/pricing");
    const notice = page.getByRole("dialog", { name: "This is a portfolio project" });
    await expect(notice).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(notice).toBeHidden();
  });

  test("the lamp board plays once the notice is closed", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Waiting for the first check")).toBeVisible();
    await page.getByRole("button", { name: "Explore the demo" }).click();
    await page.getByRole("img", { name: /1,440 lamps/ }).scrollIntoViewIfNeeded();
    await expect(page.getByText(/^Answered in \d+ ms$/)).toBeVisible();
  });
});
