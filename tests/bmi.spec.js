import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://www.calculator.net/bmi-calculator.html");
  await page.locator("#cheightmeter").click();
  await page.locator("#cheightmeter").fill("168");
  await page.locator("#ckg").dblclick();
  await page.locator("#ckg").fill("52");
  await page.locator("#cage").dblclick();
  await page.locator("#cage").fill("22");
  await page.getByRole("button", { name: "Calculate" }).click();
  await page.getByText("BMI = 18.4 kg/m2").click();
  await page
    .getByRole("heading", { name: "Result Save this calculation" })
    .click();
});
