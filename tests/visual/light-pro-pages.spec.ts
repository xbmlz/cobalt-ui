import { expect, test } from '@playwright/test'

const pages = [
  ['pro-card', '/pro/card'],
  ['pro-descriptions', '/pro/descriptions'],
  ['pro-form', '/pro/form'],
  ['pro-layout', '/pro/layout'],
  ['pro-list', '/pro/list'],
  ['pro-skeleton', '/pro/skeleton'],
  ['pro-table', '/pro/table'],
] as const

for (const [name, path] of pages) {
  test(`light ${name}`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('vitepress-theme-appearance', 'light'))
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto(path)
    await page.evaluate(() => document.documentElement.classList.remove('dark'))
    await page.waitForSelector('.vp-doc h1', { timeout: 15000 })
    await page.waitForTimeout(300)
    await expect(page).toHaveScreenshot(`light-${name}.png`, {
      animations: 'disabled',
      maxDiffPixelRatio: 0.06,
    })
  })
}
