import { expect, test, type Page } from '@playwright/test';
import { login } from './helpers';

async function count(page: Page) {
  return Number(await page.getByTestId('board-canvas').getAttribute('data-elements'));
}

test('geometry instruments: ruler, compass, polygon, triangle, protractor, axes and function graph', async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1280, height: 900 });
  await login(page, 'teacher@onlinemath.uz', 'en');
  await page.goto('/en/board');
  await page.getByTestId('new-board').click();
  await expect(page.getByTestId('board-canvas').locator('canvas').first()).toBeVisible({
    timeout: 20_000,
  });
  const box = (await page.getByTestId('board-canvas').boundingBox())!;
  const at = (x: number, y: number) => [box.x + x, box.y + y] as const;
  const drag = async (pts: [number, number][]) => {
    await page.mouse.move(...at(...pts[0]!));
    await page.mouse.down();
    for (const p of pts.slice(1)) await page.mouse.move(...at(...p), { steps: 5 });
    await page.mouse.up();
  };
  let n = await count(page);
  const grew = async () => {
    await expect.poll(() => count(page)).toBeGreaterThan(n);
    n = await count(page);
  };

  await page.getByTestId('geo-ruler').click();
  await drag([
    [80, 140],
    [280, 140],
  ]);
  await grew();

  await page.getByTestId('geo-compass').click();
  await drag([
    [200, 330],
    [280, 330],
  ]);
  await expect(page.getByTestId('geo-readout')).toContainText('r = 4');
  const sweepPts: [number, number][] = [];
  for (let a = 0; a <= 360; a += 20)
    sweepPts.push([
      200 + 80 * Math.cos((a * Math.PI) / 180),
      330 - 80 * Math.sin((a * Math.PI) / 180),
    ]);
  await drag(sweepPts);
  await grew();

  await page.getByTestId('geo-polygon').click();
  await page.getByTestId('geo-sides').fill('5');
  await drag([
    [180, 560],
    [240, 560],
  ]);
  await grew();

  await page.getByTestId('geo-freePolygon').click();
  for (const [x, y] of [
    [360, 560],
    [520, 560],
    [400, 420],
    [360, 560],
  ] as [number, number][])
    await page.mouse.click(...at(x, y));
  await grew();

  await page.getByTestId('geo-protractor').click();
  await drag([
    [600, 560],
    [720, 560],
  ]);
  await page.mouse.move(...at(600, 440));
  await expect(page.getByTestId('geo-readout')).toContainText('90');
  await page.mouse.click(...at(600, 440));
  await grew();

  await page.getByTestId('geo-axes').click();
  await page.mouse.click(...at(900, 380));
  await grew();
  await page.getByTestId('geo-plot').click();
  await page.getByTestId('geo-expr').fill('x^2/4 - 3');
  await page.getByTestId('geo-plot-draw').click();
  await grew();
});
