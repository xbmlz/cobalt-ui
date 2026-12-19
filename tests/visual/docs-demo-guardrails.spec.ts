import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('vitepress-theme-appearance', 'light'))
  await page.emulateMedia({ colorScheme: 'light' })
})

test('pro-list demo header keeps component typography and zh-CN pagination', async ({ page }) => {
  await page.goto('/pro/list')
  await page.waitForSelector('.ud-pro-list')
  await page.waitForTimeout(200)

  const metrics = await page.evaluate(() => {
    const style = (selector: string) => {
      const element = document.querySelector(selector)
      if (!element)
        return null
      const computed = getComputedStyle(element)
      const rect = element.getBoundingClientRect()
      return {
        fontSize: computed.fontSize,
        fontWeight: computed.fontWeight,
        lineHeight: computed.lineHeight,
        marginTop: computed.marginTop,
        marginBottom: computed.marginBottom,
        y: rect.y,
      }
    }
    const items = [
      ...document.querySelectorAll('.ud-pro-list__item'),
    ].slice(0, 2).map((element) => {
      const computed = getComputedStyle(element)
      const rect = element.getBoundingClientRect()
      return {
        marginTop: computed.marginTop,
        marginBottom: computed.marginBottom,
        y: rect.y,
      }
    })
    return {
      title: style('.ud-pro-list__title'),
      description: style('.ud-pro-list__description'),
      descriptionText: style('.ud-pro-list__description-text'),
      list: style('.ud-pro-list'),
      items,
    }
  })

  expect(metrics.title).toMatchObject({
    fontSize: '14px',
    fontWeight: '600',
    lineHeight: '22px',
    marginTop: '0px',
    marginBottom: '0px',
  })
  expect(metrics.description).toMatchObject({
    fontSize: '12px',
    lineHeight: '20px',
    marginTop: '0px',
    marginBottom: '0px',
  })
  expect(metrics.descriptionText).toMatchObject({
    fontSize: '12px',
    lineHeight: '20px',
    marginTop: '0px',
    marginBottom: '0px',
  })
  expect(metrics.list?.lineHeight).toBe('22px')
  expect(metrics.items[0]?.marginTop).toBe('0px')
  expect(metrics.items[1]?.marginTop).toBe('0px')
  expect(metrics.items[0]?.y).toBeCloseTo(metrics.items[1]?.y ?? 0, 1)

  await expect(page.locator('.ud-pagination__total').first()).toHaveText('共 5 条')
  await expect(page.locator('.ud-pagination__sizes .ud-select__single').first()).toHaveText('每页 4 条')
})

test('docs article table typography does not leak into Table demos', async ({ page }) => {
  await page.goto('/components/table')
  await page.waitForSelector('.ud-table__table')

  const table = await page.locator('.ud-table__table').first().evaluate((element) => {
    const computed = getComputedStyle(element)
    return { borderCollapse: computed.borderCollapse }
  })

  expect(table.borderCollapse).toBe('separate')
})

test('docs article typography does not leak into Steps, Timeline, ProLayout, or Drawer demos', async ({ page }) => {
  await page.goto('/components/steps')
  await page.waitForSelector('.ud-steps')
  const steps = await page.locator('.ud-steps').first().evaluate((element) => {
    const computed = getComputedStyle(element)
    return {
      paddingLeft: computed.paddingLeft,
      marginLeft: computed.marginLeft,
      listStyleType: computed.listStyleType,
    }
  })
  expect(steps.paddingLeft).toBe('0px')
  expect(steps.marginLeft).toBe('0px')
  expect(steps.listStyleType).toBe('none')

  await page.goto('/components/timeline')
  await page.waitForSelector('.ud-timeline')
  const timeline = await page.locator('.ud-timeline').first().evaluate((element) => {
    const computed = getComputedStyle(element)
    return {
      paddingLeft: computed.paddingLeft,
      lineHeight: computed.lineHeight,
    }
  })
  expect(timeline.paddingLeft).toBe('0px')
  expect(timeline.lineHeight).toBe('22px')
  const timelineMargins = await page.locator('.ud-timeline__item').evaluateAll(elements => elements.slice(0, 2).map(element => getComputedStyle(element).marginTop))
  expect(timelineMargins).toEqual(['0px', '0px'])

  await page.goto('/pro/layout')
  await page.waitForSelector('.ud-pro-layout-menu__item')
  const menuMargins = await page.locator('.ud-pro-layout-menu__item').evaluateAll(elements => elements.slice(0, 2).map(element => getComputedStyle(element).marginTop))
  expect(menuMargins).toEqual(['0px', '0px'])

  await page.goto('/components/drawer')
  await page.waitForSelector('.ud-drawer__title')
  const drawerTitle = await page.locator('.ud-drawer__title').first().evaluate((element) => {
    const computed = getComputedStyle(element)
    return {
      fontSize: computed.fontSize,
      fontWeight: computed.fontWeight,
      lineHeight: computed.lineHeight,
      marginTop: computed.marginTop,
      marginBottom: computed.marginBottom,
    }
  })
  expect(drawerTitle).toMatchObject({
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '24px',
    marginTop: '0px',
    marginBottom: '0px',
  })
})
