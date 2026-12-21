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

  const header = await page.locator('.ud-table__th').first().evaluate((element) => {
    const computed = getComputedStyle(element)
    return {
      borderTopWidth: computed.borderTopWidth,
      borderRightWidth: computed.borderRightWidth,
      borderBottomWidth: computed.borderBottomWidth,
      borderLeftWidth: computed.borderLeftWidth,
      paddingTop: computed.paddingTop,
      paddingLeft: computed.paddingLeft,
    }
  })
  expect(header).toEqual({
    borderTopWidth: '0px',
    borderRightWidth: '0px',
    borderBottomWidth: '1px',
    borderLeftWidth: '0px',
    paddingTop: '12px',
    paddingLeft: '12px',
  })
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

test('pro-table density select stays 96px wide in the toolbar', async ({ page }) => {
  await page.goto('/pro/table')
  await page.waitForSelector('.pro-table-editable-demo .ud-pro-table__density')

  const width = await page.locator('.pro-table-editable-demo .ud-pro-table__density').evaluate((element) => {
    return element.getBoundingClientRect().width
  })

  expect(width).toBeCloseTo(96, 0)
})

test('grid demos keep horizontal and responsive gutters aligned', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/components/grid')
  await page.waitForSelector('.ud-row')

  const metrics = await page.evaluate(() => {
    const rows = [
      ...document.querySelectorAll('.ud-demo__preview .ud-row'),
    ]
    const measureRow = (row: Element) => {
      const cols = [
        ...row.querySelectorAll(':scope > .ud-col'),
      ]
      const cells = [
        ...row.querySelectorAll('.grid-demo__cell'),
      ]
      const first = cells[0]?.getBoundingClientRect()
      const second = cells[1]?.getBoundingClientRect()
      const rowRect = row.getBoundingClientRect()
      const colRect = cols[0]?.getBoundingClientRect()
      return {
        colCount: cols.length,
        rowMarginLeft: getComputedStyle(row).marginLeft,
        colPaddingLeft: cols[0]
          ? getComputedStyle(cols[0]).paddingLeft
          : null,
        colWidths: cols.map(col => col.getBoundingClientRect().width),
        colRatio: colRect && rowRect.width
          ? colRect.width / rowRect.width
          : 0,
        cellGap: first && second
          ? second.left - first.right
          : 0,
        wrapped: new Set(cells.map(cell => Math.round(cell.getBoundingClientRect().top))).size > 1,
      }
    }
    const basicRow = rows.find(row => row.textContent?.includes('col-6')
      && row.querySelectorAll(':scope > .ud-col').length === 4)
    const responsiveRow = rows.find(row => row.textContent?.includes('responsive col'))
    return {
      basic: measureRow(basicRow!),
      responsive: measureRow(responsiveRow!),
    }
  })

  expect(metrics.basic).toMatchObject({
    colCount: 4,
    rowMarginLeft: '-8px',
    colPaddingLeft: '8px',
    wrapped: false,
  })
  expect(metrics.basic.cellGap).toBeCloseTo(16, 0)
  expect(metrics.basic.colRatio).toBeCloseTo(0.25, 2)
  expect(metrics.responsive).toMatchObject({
    colCount: 4,
    rowMarginLeft: '-12px',
    colPaddingLeft: '12px',
    wrapped: false,
  })
  expect(metrics.responsive.cellGap).toBeCloseTo(24, 0)
  expect(metrics.responsive.colRatio).toBeCloseTo(0.25, 2)
  for (const width of metrics.responsive.colWidths)
    expect(width).toBeCloseTo(metrics.responsive.colWidths[0]!, 0)
})

test('splitter demos fill the preview and support drag and collapse', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/components/splitter')
  await page.waitForSelector('.splitter-basic-demo .ud-splitter')

  const basic = page.locator('.splitter-basic-demo .ud-splitter')
  const sizes = await basic.evaluate((element) => {
    const preview = element.closest('.ud-demo__preview')!
    const style = getComputedStyle(preview)
    const innerWidth = preview.getBoundingClientRect().width
      - Number.parseFloat(style.paddingLeft)
      - Number.parseFloat(style.paddingRight)
      - Number.parseFloat(style.borderLeftWidth)
      - Number.parseFloat(style.borderRightWidth)
    const stage = element.closest('.splitter-basic-demo')!
    return {
      stageWidth: stage.getBoundingClientRect().width,
      innerWidth,
    }
  })
  expect(sizes.stageWidth).toBeCloseTo(sizes.innerWidth, 0)

  const firstPanel = basic.locator('.ud-splitter__panel').first()
  const handle = basic.locator('[role="separator"]')
  const before = await firstPanel.boundingBox()
  const handleBox = await handle.boundingBox()
  await page.mouse.move(handleBox!.x + handleBox!.width / 2, handleBox!.y + handleBox!.height / 2)
  await page.mouse.down()
  await page.mouse.move(handleBox!.x + handleBox!.width / 2 + 80, handleBox!.y + handleBox!.height / 2, { steps: 4 })
  await page.mouse.up()
  await expect.poll(async () => (await firstPanel.boundingBox())?.width ?? 0).toBeGreaterThan(before!.width + 40)

  const collapsible = page.locator('.splitter-collapsible-demo .ud-splitter')
  const collapsePanel = collapsible.locator('.ud-splitter__panel').first()
  const collapseHandle = collapsible.locator('[role="separator"]').first()
  await collapseHandle.hover()
  const collapseButton = collapseHandle.locator('.ud-splitter__collapse--end')
  await expect(collapseButton).toHaveAttribute('aria-label', 'Collapse panel')
  await collapseButton.click()
  await expect.poll(async () => (await collapsePanel.boundingBox())?.width ?? 0).toBeLessThan(1)
  await expect(collapsePanel).toHaveClass(/is-collapsed/)
  await expect(collapseHandle.locator('.ud-splitter__collapse--end')).toHaveAttribute('aria-label', 'Expand panel')
})

test('pro table column settings support drag sorting and reset', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/pro/table')
  const demo = page.locator('.pro-table-toolbar-demo')
  await demo.locator('.ud-pro-table').first().waitFor()
  await demo.getByRole('button', { name: /列设置/ }).click()

  const items = page.locator('.ud-pro-table__columns-list .ud-pro-table__column-item')
  await expect(items).toHaveCount(4)
  await expect(items.locator('.ud-checkbox')).toHaveText(['姓名', '部门', '岗位', '备注'])

  await items.nth(2).dispatchEvent('dragstart')
  await items.nth(0).dispatchEvent('dragover')
  await items.nth(0).dispatchEvent('drop')
  await expect(items.locator('.ud-checkbox')).toHaveText(['岗位', '姓名', '部门', '备注'])
  await expect(demo.locator('.ud-table__th')).toHaveText(['序号', '岗位', '姓名', '部门'])

  await page.locator('.ud-pro-table__reset-columns').click()
  await expect(items.locator('.ud-checkbox')).toHaveText(['姓名', '部门', '岗位', '备注'])
  await expect(demo.locator('.ud-table__th')).toHaveText(['序号', '姓名', '部门', '岗位'])
})
