import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import type { Question } from '../src/content';
const questions = JSON.parse(readFileSync(new URL('../src/questions.json', import.meta.url), 'utf8')) as Question[];

test('bilingual game flow, timer, reveal, undo, persistence and reset', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Navidad');
  await page.getByRole('button', { name: 'Start Game Iniciar juego' }).click();
  await expect(page.locator('.category-card')).toHaveCount(10);
  await page.locator('.category-card').first().click();
  await expect(page.locator('.ornament')).toHaveCount(3);
  await page.getByRole('button', { name: /Easy \/ Fácil.*Available/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(questions[0].question.en);
  await expect(page.locator('.answer-panel')).toHaveCount(0);
  await expect(page.locator('.fact')).toHaveCount(0);
  await page.getByRole('button', { name: 'Settings Configuración' }).click();
  await page.getByRole('checkbox').check();
  await page.locator('select').selectOption('15');
  await page.getByRole('button', { name: 'Close Cerrar', exact: true }).click();
  await page.getByRole('button', { name: 'Start timer Iniciar temporizador' }).click();
  await expect(page.getByRole('timer')).toHaveText('14', { timeout: 3000 });
  await page.getByRole('button', { name: 'Pause timer Pausar temporizador' }).click();
  await page.getByRole('button', { name: 'Reset timer Reiniciar temporizador' }).click();
  await expect(page.getByRole('timer')).toHaveText('15');
  await page.locator('h1').focus();
  await page.keyboard.press('Space');
  await expect(page.locator('.answer-panel')).toContainText(questions[0].answer.es);
  await expect(page.locator('.fact')).toContainText(questions[0].fact.es);
  await page.getByRole('button', { name: 'Undo reveal Deshacer respuesta' }).click();
  await expect(page.locator('.answer-panel')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reveal Answer Mostrar respuesta' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Resume Game Continuar juego' }).click();
  await expect(page.locator('.progress-row')).toContainText('1 / 30');
  await page.locator('.category-card').first().click();
  await expect(page.locator('.ornament.frosted')).toHaveCount(1);
  await page.locator('.ornament.frosted').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel Cancelar' }).click();
  await page.getByRole('button', { name: 'Settings Configuración' }).click();
  await page.getByRole('button', { name: 'Start a new game Iniciar un nuevo juego' }).click();
  await page.getByRole('button', { name: 'Confirm Confirmar' }).click();
  await expect(page.locator('.progress-row')).toContainText('0 / 30');
});

for (const [width, height] of [[1280, 720], [1920, 1080], [3840, 2160]]) {
  test(`board fits ${width}×${height} and uses local assets`, async ({ page, context }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await context.setOffline(true);
    await page.getByRole('button', { name: 'Start Game Iniciar juego' }).click();
    await expect(page.locator('.category-card')).toHaveCount(10);
    expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.locator('.category-card').first().click();
    await expect(page.locator('.ornament')).toHaveCount(3);
    await expect(page.locator('.ornament:enabled')).toHaveCount(3);
    const tree = await page.locator('.ornament-screen .tree').boundingBox();
    expect(tree!.height / tree!.width).toBeGreaterThanOrEqual(0.7);
    expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1)).toBe(true);
    for (const ornament of await page.locator('.ornament').all()) {
      const bounds = await ornament.boundingBox();
      expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(tree!.y + tree!.height);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
    }
  });
}

test('all 30 ornaments reveal their bilingual answers, persist completion and fit the TV', async ({ page, context }) => {
  test.setTimeout(180000);
  await page.goto('/');
  await context.setOffline(true);
  await page.getByRole('button', { name: 'Start Game Iniciar juego' }).click();
  for (const categoryId of new Set(questions.map(question => question.category))) {
    const categoryIndex = [...new Set(questions.map(question => question.category))].indexOf(categoryId);
    const categoryQuestions = questions.filter(question => question.category === categoryId);
    for (const [index, question] of categoryQuestions.entries()) {
      await page.locator('.category-card').nth(categoryIndex).click();
      expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1), `${question.id} category tree fits the TV`).toBe(true);
      await page.locator('.ornament').nth(index).click();
      await expect(page.locator('h1')).toContainText(question.question.en);
      await expect(page.locator('.answer-panel')).toHaveCount(0);
      await page.getByRole('button', { name: 'Reveal Answer Mostrar respuesta' }).click();
      await expect(page.locator('.answer-panel')).toContainText(question.answer.en);
      await expect(page.locator('.fact')).toContainText(question.fact.es);
      for (const [width, height] of [[1280,720], [1920,1080], [3840,2160]]) {
        await page.setViewportSize({ width, height });
        const layout = await page.evaluate(() => ({
          scrollHeight: document.documentElement.scrollHeight,
          scrollWidth: document.documentElement.scrollWidth,
          viewportHeight: innerHeight,
          viewportWidth: innerWidth,
          cardHeight: Math.round(document.querySelector('.question-card')!.getBoundingClientRect().height),
        }));
        if (layout.scrollHeight > height + 1 || layout.scrollWidth > width + 1) {
          await page.screenshot({ path: test.info().outputPath('overflow.png'), fullPage: true });
          throw new Error(`${question.id} at ${width}x${height}: ${JSON.stringify(layout)}`);
        }
      }
      await page.setViewportSize({ width: 1280, height: 720 });
      if (question === questions.at(-1)) {
        await page.getByRole('button', { name: 'Next Question Siguiente pregunta' }).click();
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Merry Christmas, family!');
      } else {
        await page.getByRole('button', { name: 'Back to Categories Volver a las categorías' }).click();
      }
    }
  }
  await context.setOffline(false);
  await page.reload();
  await page.getByRole('button', { name: 'Resume Game Continuar juego' }).click();
  await expect(page.locator('.progress-row')).toContainText('30 / 30');
  await expect(page.locator('.category-card.finished')).toHaveCount(10);
});

test('fullscreen and host keyboard shortcuts operate during the game', async ({ page }) => {
  await page.goto('/');
  await page.locator('h1').focus();
  await page.keyboard.press('f');
  await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
  await page.keyboard.press('f');
  await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(false);
  await page.getByRole('button', { name: 'Start Game Iniciar juego' }).click();
  await page.locator('.category-card').first().click();
  await page.locator('.ornament').first().click();
  await page.keyboard.press('Space');
  await expect(page.locator('.answer-panel')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('h1')).toContainText(questions[1].question.en);
  await page.keyboard.press('b');
  await expect(page.locator('.category-card')).toHaveCount(10);
});
