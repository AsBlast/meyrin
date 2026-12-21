import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ROUTE_PATHS } from '../../src/app/paths';

const errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const list: string[] = [];
  errors.set(page, list);
  page.on('pageerror', (e) => list.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('404')) list.push(m.text());
  });
});
test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]));

/** Attend l'hydratation : React Router pose son contexte puis l'application devient interactive. */
const ready = (page: Page) => page.waitForLoadState('networkidle');

for (const path of ROUTE_PATHS.filter((p) => p !== '/404/')) {
  test(`page ${path} : H1 unique, pas de débordement, axe`, async ({ page }) => {
    await page.goto(path);
    await ready(page);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr-CH');
    await expect(page.locator('meta[name=description]')).toHaveCount(1);
    await expect(page).toHaveTitle(/Meyrin Pétanque/);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual(
      [],
    );
  });
}

test('navigation entre les pages', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await page.getByRole('link', { name: 'Nos concours' }).click();
  await expect(page).toHaveURL('/concours/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Concours 2027');
  await expect(page.getByText('Rubrique en préparation pour 2027.')).toBeVisible();
});

test('formulaire d’adhésion', async ({ page }) => {
  await page.goto('/adhesion/');
  await ready(page);
  await page.getByRole('button', { name: 'Envoyer' }).click();
  await expect(page.getByText('Le formulaire contient des erreurs.')).toBeVisible();
  await page.getByLabel('Nom').fill('Jeanne Test');
  await page.getByLabel('Adresse e-mail').fill('jeanne@example.com');
  await page.getByLabel('Message').fill('Je souhaite rejoindre le club.');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Envoyer' }).click();
  await expect(page.getByText('n’a pas été transmis')).toBeVisible();
});

test('galerie : lightbox au clavier', async ({ page }) => {
  await page.goto('/galerie/');
  await ready(page);
  const first = page.getByRole('button', { name: 'Agrandir : LNA — Meyrin, saison 2025' });
  await first.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByRole('heading')).toHaveText('Coupe d’Europe des clubs 2023');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});

test('menu mobile : focus piégé et Échap', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 768, 'menu hamburger sous 768 px uniquement');
  await page.goto('/');
  await ready(page);
  const toggle = page.getByRole('button', { name: 'Menu' });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  await expect(nav.getByRole('link', { name: 'Le club' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(nav.getByRole('link', { name: 'Hommages' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('404 : statut HTTP et page dédiée', async ({ page }) => {
  const response = await page.goto('/nexiste-pas/');
  expect(response?.status()).toBe(404);
  await ready(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page introuvable');
  await page.getByRole('link', { name: 'Retour à l’accueil' }).click();
  await expect(page).toHaveURL('/');
});

test('aucun défilement horizontal aux largeurs cibles', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop-1440');
  for (const width of [320, 360, 480, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await ready(page);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `largeur ${width}`).toBeLessThanOrEqual(0);
  }
});

test('HTML pré-rendu indexable sans JavaScript', async ({ request }) => {
  for (const path of ROUTE_PATHS.filter((p) => p !== '/404/')) {
    const html = await (await request.get(path)).text();
    expect(html, path).toContain('<h1');
    expect(html, path).toContain('name="description"');
  }
});
