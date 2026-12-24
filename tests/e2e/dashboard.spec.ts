import { expect, test } from "./fixtures";
import { expectNoA11yViolations, expectNoHorizontalScroll } from "./a11y";

test.describe("dashboard", () => {
  test("redirects signed-out visitors to sign-in", async ({ page }) => {
    await page.goto("/dashboard/billing");
    await expect(page).toHaveURL(/\/sign-in\?next=%2Fdashboard%2Fbilling/);
    await expectNoA11yViolations(page);
  });

  test("demo account can sign in, see the Free plan and sign out", async ({ page }) => {
    await page.goto("/sign-in");
    await page.getByRole("button", { name: "Continue with the demo account" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("All 3 monitors are up");
    await expect(page.getByTestId("current-plan")).toContainText("Free");
    await expect(page.getByTestId("insights-locked")).toBeVisible();
    await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "3");
    await expectNoA11yViolations(page);
    await expectNoHorizontalScroll(page);

    await page.getByRole("link", { name: "Billing" }).click();
    await expect(page).toHaveURL(/\/dashboard\/billing$/);
    await expect(page.getByRole("link", { name: "Billing" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByTestId("billing-plan")).toContainText("Free");
    // No Stripe keys in this run, so upgrades are switched off and say why.
    await expect(page.getByText("Upgrades are off because")).toBeVisible();
    await expect(page.getByRole("button", { name: /Upgrade to/ })).toHaveCount(0);
    await expectNoA11yViolations(page);

    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page).toHaveURL("/");
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/sign-in/);
  });

  test("the plan preview unlocks the paid dashboard and can be undone", async ({ page }) => {
    await page.goto("/dashboard/billing");
    await page.getByRole("button", { name: "Continue with the demo account" }).click();
    await page.getByRole("button", { name: "Preview Pro" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Docs is down");
    await expect(page.getByTestId("current-plan")).toHaveText("Pro");
    await expect(page.getByRole("img", { name: /Public API: average/ })).toBeVisible();
    await expectNoA11yViolations(page);
    await expectNoHorizontalScroll(page);

    await page.getByRole("link", { name: "Switch plan" }).click();
    await expect(page.getByText("Nothing was bought.")).toBeVisible();
    await expectNoA11yViolations(page);
    await page.getByRole("button", { name: "Go back to Free" }).click();
    await expect(page.getByTestId("current-plan")).toHaveText("Free");
    await expect(page.getByTestId("insights-locked")).toBeVisible();
  });

  test("sign-in keeps the page you were going to", async ({ page }) => {
    await page.goto("/dashboard/billing");
    await page.getByRole("button", { name: "Continue with the demo account" }).click();
    await expect(page).toHaveURL(/\/dashboard\/billing$/);
  });

  test("sign-in keeps the yearly choice made on the pricing page", async ({ page }) => {
    await page.goto("/pricing");
    await page.getByText(/Yearly/).click();
    await page.getByRole("link", { name: "Choose Pro" }).click();
    await page.getByRole("button", { name: "Continue with the demo account" }).click();
    await expect(page).toHaveURL(/\/dashboard\/billing\?interval=year$/);
    // By role, because Next.js keeps the page you came from in the DOM, hidden.
    await expect(page.getByRole("list", { name: "Plans" }).getByTestId("price-pro")).toHaveText("$10");
  });

  test("a signed-in visitor skips the sign-in page", async ({ page }) => {
    await page.goto("/sign-in");
    await page.getByRole("button", { name: "Continue with the demo account" }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await page.goto("/sign-in");
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test("a forged next parameter cannot redirect off-site", async ({ page }) => {
    await page.goto("/sign-in?next=//evil.example");
    await page.getByRole("button", { name: "Continue with the demo account" }).click();
    await expect(page).toHaveURL(/localhost:3100\/dashboard$/);
  });
});
