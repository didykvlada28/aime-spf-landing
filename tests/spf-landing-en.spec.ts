import { test, expect } from "@playwright/test";

test.describe("English SPF landing page", () => {
  test("renders premium English landing with WhatsApp conversion", async ({
    page,
  }) => {
    await page.goto("/en.html");

    await expect(
      page.getByRole("heading", { name: /premium skin protection for every day/i }),
    ).toBeVisible();

    await expect(
      page.getByText(
        /lightweight mineral spf 50 formula for daily comfort and skin protection/i,
      ),
    ).toBeVisible();

    await expect(page.getByText(/spf 50/i)).toBeVisible();
    await expect(page.getByText(/mineral protection/i)).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: /why regular spf often fails for daily use/i,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /this is more than just spf/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /benefits/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /your skin's future starts today/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: /ready to upgrade your daily skin protection/i,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /message us on whatsapp/i }),
    ).toBeVisible();

    await expect(page.locator("a[href='https://wa.me/+35799977871']")).toHaveCount(
      3,
    );

    await expect(
      page.locator("[data-testid='whatsapp-floating']"),
    ).toBeVisible();
  });

  test("switches from English page to Russian page", async ({ page }) => {
    await page.goto("/en.html");

    await page.getByRole("link", { name: /^RU$/ }).click();

    await expect(page).toHaveURL(/\/index\.html$/);
    await expect(
      page.getByRole("heading", { name: /премиальная защита кожи на каждый день/i }),
    ).toBeVisible();
  });
});
