import { test, expect } from '@playwright/test'

test('book -> cart -> checkout -> pay -> success', async ({ page }) => {
  await page.goto('/books')
  await expect(page.getByRole('heading', { name: '图书' })).toBeVisible()

  // Add first book
  await page.getByRole('button', { name: '加入购物车' }).first().click()

  await page.getByRole('link', { name: '购物车' }).click()
  await expect(page.getByRole('heading', { name: '购物车' })).toBeVisible()
  await page.getByRole('button', { name: '去结算' }).click()

  await expect(page.getByRole('heading', { name: '确认下单' })).toBeVisible()
  await page.getByRole('button', { name: '提交订单并去支付' }).click()

  await expect(page.getByRole('heading', { name: '支付' })).toBeVisible()
  await page.getByRole('button', { name: '生成二维码' }).click()

  // Open mock cashier and confirm success
  const [cashier] = await Promise.all([
    page.context().waitForEvent('page'),
    page.getByRole('link', { name: /打开模拟收银台/ }).click(),
  ])
  await cashier.getByRole('button', { name: '支付成功' }).click()
  await cashier.close()

  // Back to order detail after polling
  await expect(page.getByRole('heading', { name: '订单详情' })).toBeVisible({ timeout: 30_000 })
})

