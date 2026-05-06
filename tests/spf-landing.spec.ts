import { test, expect } from "@playwright/test";

test.describe("SPF product landing page", () => {
  test("renders full SPF landing flow with WhatsApp conversion", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /премиальная защита кожи на каждый день/i,
      }),
    ).toBeVisible();

    await expect(
      page.getByText(
        /легкая минеральная формула с spf 50 для ежедневного комфорта и защиты кожи/i,
      ),
    ).toBeVisible();
    await expect(page.getByText(/spf 50/i)).toBeVisible();
    await expect(page.getByText(/минеральная защита/i)).toBeVisible();

    await expect(
      page.getByRole("link", { name: /написать в whatsapp/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: /почему обычные spf не работают для ежедневного использования/i,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /это больше, чем просто spf/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /преимущества/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /будущее вашей кожи начинается сегодня/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: /готовы перейти на новый уровень защиты кожи/i,
      }),
    ).toBeVisible();

    await expect(page.locator("a[href='https://wa.me/+35799977871']")).toHaveCount(
      3,
    );

    await expect(
      page.locator("[data-testid='whatsapp-floating']"),
    ).toBeVisible();
  });
});
