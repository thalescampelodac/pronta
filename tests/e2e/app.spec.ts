import { expect, test } from '@playwright/test'

test('landing page exposes core value proposition', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /Uma base pronta/i })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Comecar cadastro' })).toBeVisible()
})

test('login page shows email and Google access paths', async ({ page }) => {
  await page.goto('/login')

  await expect(page.getByRole('heading', { name: 'Entrar na sua conta' })).toBeVisible()
  await expect(page.getByLabel('Email')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Continuar com Google' })).toBeVisible()
})
