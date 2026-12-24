import { test as base } from "@playwright/test";

export { expect } from "@playwright/test";

/** Visits with the portfolio notice already dismissed and animations off. The notice has its own spec. */
export const test = base.extend({
  contextOptions: { reducedMotion: "reduce" },
  page: async ({ page }, provide) => {
    await page.addInitScript(() => sessionStorage.setItem("lumen.noticeSeen", "1"));
    await provide(page);
  },
});
