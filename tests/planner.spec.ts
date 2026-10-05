import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-10-05T20:00:00+02:00"))
  await page.goto("/")
})

test("waits for Calculate and clears old results when the time changes", async ({
  page,
}) => {
  await expect(
    page.getByRole("heading", { name: "Go to bed at", exact: true })
  ).toHaveCount(0)
  await page.getByRole("button", { name: "Calculate bedtimes" }).click()
  await expect(page.getByRole("status")).toContainText("23:15")
  await page.getByLabel("I want to wake up at", { exact: true }).fill("08:00")
  await expect(
    page.getByRole("heading", { name: "Go to bed at", exact: true })
  ).toHaveCount(0)
  await expect(page.getByRole("status")).toContainText("Calculate again")
  await page.getByRole("button", { name: "Calculate bedtimes" }).click()
  await expect(page.getByRole("status")).toContainText("00:15")
  await expect(page.getByRole("status")).toContainText("08:00")
})

test("supports bedtime, sleep-now and keyboard submission without live recalculation", async ({
  page,
}) => {
  await page.getByRole("tab", { name: "Sleep at", exact: true }).click()
  await page.getByLabel("I’m going to bed at", { exact: true }).fill("22:00")
  await page.getByLabel("I’m going to bed at", { exact: true }).press("Enter")
  await expect(page.getByRole("status")).toContainText("05:45")
  await page.getByRole("tab", { name: "Sleep now", exact: true }).click()
  await expect(
    page.getByRole("heading", { name: "Wake up at", exact: true })
  ).toHaveCount(0)
  await page.getByRole("button", { name: "Calculate wake-up times" }).click()
  await expect(page.getByRole("status")).toContainText("03:45")
  await page.clock.setFixedTime(new Date("2026-10-05T21:00:00+02:00"))
  await expect(page.getByRole("status")).toContainText("03:45")
  await page.getByRole("button", { name: "Calculate wake-up times" }).click()
  await expect(page.getByRole("status")).toContainText("04:45")
})

test("keeps optional settings closed and recalculates latency only on request", async ({
  page,
}) => {
  await expect(page.locator("details")).not.toHaveAttribute("open")
  await page.getByRole("button", { name: "Calculate bedtimes" }).click()
  await page.locator("summary").click()
  await page
    .getByLabel("Time to fall asleep", { exact: true })
    .selectOption("30")
  await expect(page.getByRole("status")).toContainText("Calculate again")
  await expect(
    page.getByRole("heading", { name: "Go to bed at", exact: true })
  ).toHaveCount(0)
  await page.getByRole("button", { name: "Calculate bedtimes" }).click()
  await expect(page.getByRole("status")).toContainText("23:00")
  await expect(page.getByRole("status")).toContainText("Includes 30 min")
})

test("clears results for an empty input and disables Calculate", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Calculate bedtimes" }).click()
  await page.getByLabel("I want to wake up at", { exact: true }).fill("")
  await expect(
    page.getByRole("heading", { name: "Go to bed at", exact: true })
  ).toHaveCount(0)
  await expect(
    page.getByRole("button", { name: "Calculate bedtimes" })
  ).toBeDisabled()
})

test("retains language, theme and settings through the legacy route", async ({
  page,
}) => {
  await page.locator("summary").click()
  await page
    .getByLabel("Time to fall asleep", { exact: true })
    .selectOption("30")
  await page.getByLabel("Clock format", { exact: true }).selectOption("12")
  await page.getByRole("button", { name: "Switch to Slovak" }).click()
  await page.getByRole("button", { name: "Vybrať vzhľad" }).click()
  await page.getByRole("menuitemradio", { name: "Tmavý", exact: true }).click()
  await page.goto("/calculator")
  await expect(page).toHaveURL(/\/$/)
  await expect(
    page.getByRole("heading", { name: "Kalkulačka spánku", exact: true })
  ).toBeVisible()
  await page.locator("summary").click()
  await expect(page.getByLabel("Čas na zaspanie", { exact: true })).toHaveValue(
    "30"
  )
  await expect(page.getByLabel("Formát času", { exact: true })).toHaveValue(
    "12"
  )
  await expect(page.locator("html")).toHaveAttribute("lang", "sk")
  await expect(page.locator("html")).toHaveClass(/dark/)
})

for (const width of [320, 640, 768, 1440]) {
  test(`fits ${width}px in both languages and themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    for (const language of ["en", "sk"]) {
      if (language === "sk")
        await page.getByRole("button", { name: "Switch to Slovak" }).click()
      await page.locator("summary").click()
      await page
        .getByLabel(language === "en" ? "Clock format" : "Formát času", {
          exact: true,
        })
        .selectOption("12")
      await page.locator("summary").click()
      await page
        .getByRole("button", {
          name:
            language === "en"
              ? "Calculate bedtimes"
              : "Vypočítať čas zaspávania",
        })
        .click()
      for (const theme of ["light", "dark"]) {
        await page
          .getByRole("button", {
            name: language === "en" ? "Choose theme" : "Vybrať vzhľad",
          })
          .click()
        await page
          .getByRole("menuitemradio", {
            name:
              language === "en"
                ? theme === "light"
                  ? "Light"
                  : "Dark"
                : theme === "light"
                  ? "Svetlý"
                  : "Tmavý",
            exact: true,
          })
          .click()
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth
          )
        ).toBe(true)
        await expect(page.getByRole("status")).toContainText("07:00")
        await expect(
          page.getByRole("button", { name: /calendar|kalendára/i })
        ).toHaveCount(0)
      }
    }
  })
}

test("settings work when browser storage is blocked", async ({ page }) => {
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Storage blocked", "SecurityError")
    }
  })
  await page.locator("summary").click()
  await page
    .getByLabel("Time to fall asleep", { exact: true })
    .selectOption("30")
  await page.getByRole("button", { name: "Calculate bedtimes" }).click()
  await expect(page.getByRole("status")).toContainText("23:00")
  await page.getByRole("button", { name: "Switch to Slovak" }).click()
  await expect(page.getByLabel("Čas na zaspanie", { exact: true })).toHaveValue(
    "30"
  )
})
