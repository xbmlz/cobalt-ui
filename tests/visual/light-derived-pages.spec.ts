import { expect, test } from '@playwright/test'

// One light-theme baseline for each base component derived from the 44
// documented component specs (see design/derived-specs.md).
const pages = [
  ['alert', '/components/alert'],
  ['auto-complete', '/components/auto-complete'],
  ['bottom-tabs', '/components/bottom-tabs'],
  ['calendar', '/components/calendar'],
  ['carousel', '/components/carousel'],
  ['chat-bubble', '/components/chat-bubble'],
  ['command-palette', '/components/command-palette'],
  ['container', '/components/container'],
  ['divider', '/components/divider'],
  ['dock', '/components/dock'],
  ['indicator', '/components/indicator'],
  ['input-chips', '/components/input-chips'],
  ['input-mask', '/components/input-mask'],
  ['keyboard-key', '/components/keyboard-key'],
  ['knob', '/components/knob'],
  ['listbox', '/components/listbox'],
  ['mockup', '/components/mockup'],
  ['order-list', '/components/order-list'],
  ['otp-input', '/components/otp-input'],
  ['panel-splitter', '/components/panel-splitter'],
  ['password-indicator', '/components/password-indicator'],
  ['qr-code', '/components/qr-code'],
  ['rich-text-editor', '/components/rich-text-editor'],
  ['scroll-top', '/components/scroll-top'],
  ['select-button', '/components/select-button'],
  ['signature-pad', '/components/signature-pad'],
  ['speed-dial', '/components/speed-dial'],
  ['stack', '/components/stack'],
  ['swap', '/components/swap'],
  ['toggle-button', '/components/toggle-button'],
  ['tour', '/components/tour'],
  ['tree', '/components/tree'],
  ['virtual-scroller', '/components/virtual-scroller'],
  ['watermark', '/components/watermark'],
] as const

for (const [name, path] of pages) {
  test(`light derived ${name}`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('vitepress-theme-appearance', 'light'))
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto(path)
    await page.evaluate(() => document.documentElement.classList.remove('dark'))
    await page.waitForSelector('.vp-doc h1', { timeout: 15000 })
    await page.waitForTimeout(300)
    // Match the dark smoke-test contract: catch gross regressions, not font
    // rasterisation differences between runners.
    await expect(page).toHaveScreenshot(`light-${name}.png`, {
      animations: 'disabled',
      maxDiffPixelRatio: 0.06,
    })
  })
}
