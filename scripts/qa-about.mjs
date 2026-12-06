// Run against a local Vite server: node scripts/qa-about.mjs [base-url]
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://127.0.0.1:5173';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function countCharacterDraws(page) {
  await page.addInitScript(() => {
    window.__aboutDrawCalls = 0;
    for (const Context of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
      if (!Context) continue;
      for (const name of ['drawElements', 'drawArrays']) {
        const original = Context.prototype[name];
        Context.prototype[name] = function (...args) {
          if (this.canvas.closest('.about-character')) window.__aboutDrawCalls++;
          return original.apply(this, args);
        };
      }
    }
  });
}
try {
  const typingContext = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const typingPage = await typingContext.newPage();
  await typingPage.goto(`${base}/about`);
  assert.equal(await typingPage.locator('.about-guide-bubble, .about-guide-ring, .about-scene-label, .about-guide-word').count(), 0, 'No decorations cover the character');
  const heading = typingPage.locator('#about-story-title');
  assert.equal(await heading.getAttribute('data-type-state'), 'pending', 'Offscreen text waits for its section');
  const before = await heading.boundingBox();
  await typingPage.evaluate(() => {
    const panel = document.querySelector('#about-chapter-1');
    window.scrollTo({ top: panel.getBoundingClientRect().top + scrollY - 115, behavior: 'instant' });
  });
  await typingPage.waitForFunction(() => {
    const letters = [...document.querySelectorAll('#about-story-title .about-type-letter')];
    const visible = letters.filter(letter => getComputedStyle(letter).opacity === '1').length;
    return visible > 0 && visible < letters.length;
  });
  const shown = () => heading.locator('.about-type-letter').evaluateAll(letters => letters.filter(letter => getComputedStyle(letter).opacity === '1').length);
  const first = await shown();
  await typingPage.waitForTimeout(150);
  assert.ok(await shown() > first, 'Letters appear progressively');
  assert.equal(await typingPage.getByRole('heading', { name: 'Your ambition. Our shared mission.', exact: true }).count(), 1, 'Accessible heading remains complete');
  await typingPage.waitForFunction(() => document.querySelector('#about-story-title').dataset.typeState === 'complete');
  const after = await heading.boundingBox();
  assert.equal(after.height, before.height, 'Typing reserves text height');
  assert.equal(after.width, before.width, 'Typing reserves text width');
  await typingPage.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  assert.equal(await heading.getAttribute('data-type-state'), 'complete', 'Completed text does not erase on reverse scroll');
  await typingContext.close();
  console.log('Typing: progressive letters, stable layout, accessible text and one-time reveal passed');

  for (const width of [1440, 820, 390, 360]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    await countCharacterDraws(page);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${base}/about`);
    await page.locator('.about-character[data-status="ready"]').waitFor({ timeout: 45000 });
    await page.waitForFunction(() => document.querySelector('.about-character-canvas').dataset.extraMotions === 'ready');
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('.about-character canvas').count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    const title = await page.locator('h1').boundingBox();
    const guide = await page.locator('.about-guide').boundingBox();
    assert.ok(width > 767 ? guide.x < title.x : guide.y < title.y);
    for (const [chapter, motion, framing, distance] of [[1, 'confident', 'half-body', 3.25], [2, 'think', 'wide', 8.2], [3, 'cheer', 'three-quarter', 4.7]]) {
      await page.evaluate(index => {
        const panel = document.querySelector(`#about-chapter-${index}`);
        window.scrollTo({ top: panel.getBoundingClientRect().top + scrollY - (innerWidth < 768 ? 100 : 115), behavior: 'instant' });
      }, chapter);
      await page.waitForFunction(({ motion, framing, distance }) => {
        const host = document.querySelector('.about-character-canvas');
        const correction = Math.max(1, .68 / (host.clientWidth / host.clientHeight));
        return host.dataset.motion === motion && host.dataset.framing === framing && Math.abs(Number(host.dataset.distance) - distance * correction) < .06;
      }, { motion, framing, distance });
      const character = await page.locator('.about-guide').boundingBox();
      const content = await page.locator(`#about-chapter-${chapter} h2`).boundingBox();
      if (width > 767) assert.ok(chapter === 3 ? character.x < content.x : character.x > content.x, `Chapter ${chapter} changes sides`);
      else assert.ok(character.y >= 95 && character.y + character.height < content.y, `Mobile chapter ${chapter} reserves space for the character`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    }
    // Scroll back through the sequence: the close-up must return to full-body.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForFunction(() => {
      const host = document.querySelector('.about-character-canvas');
      return host.dataset.chapter === '0' && host.dataset.framing === 'full-body';
    });
    if (width === 1440) {
      await page.waitForFunction(() => document.querySelector('.about-character-canvas').dataset.motion === 'talk');
      await page.evaluate(() => window.scrollTo({ top: 1000, behavior: 'instant' }));
      await page.waitForFunction(() => document.querySelector('.about-character-canvas').dataset.direction === 'down');
      assert.ok(Math.abs((await page.locator('.about-guide').boundingBox()).y - 100) < 2, 'Guide stays beside the story');
      await page.evaluate(() => window.scrollTo({ top: 800, behavior: 'instant' }));
      await page.waitForFunction(() => document.querySelector('.about-character-canvas').dataset.direction === 'up');
      await page.getByRole('link', { name: 'Our culture', exact: true }).click();
      await page.waitForFunction(() => Math.abs(document.querySelector('#about-chapter-3').getBoundingClientRect().top - 115) < 2);
      await page.waitForFunction(() => document.querySelector('.about-chapter-nav a[aria-current]').textContent === 'Our culture');
      await page.getByRole('button', { name: 'Say hello', exact: false }).click();
      await page.waitForFunction(() => document.querySelector('.about-character-canvas').dataset.motion === 'wave');
      await page.getByRole('button', { name: 'Pause motion' }).click();
      await page.mouse.move(1400, 880);
      assert.equal(await page.getByRole('button', { name: 'Resume motion' }).getAttribute('aria-pressed'), 'true');
      const frozen = await page.evaluate(() => window.__aboutDrawCalls);
      assert.ok(frozen > 0);
      await page.waitForTimeout(300);
      assert.equal(await page.evaluate(() => window.__aboutDrawCalls), frozen, 'Pause stops character rendering');
      await page.getByRole('button', { name: 'Resume motion' }).click();
      await page.waitForFunction(count => window.__aboutDrawCalls > count, frozen);
    }
    await page.locator('.about-outro .about-button').click();
    await page.waitForURL('**/contact');
    await page.waitForFunction(() => !document.documentElement.classList.contains('about-experience-active'));
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('about-experience-active')), false, 'Route cleanup restores overflow');
    assert.deepEqual(errors, []);
    await context.close();
    console.log(`About ${width}px: layout, model, navigation${width === 1440 ? ', gestures, scrolling, pause' : ''} passed`);
  }

  const reduced = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  const page = await reduced.newPage();
  await countCharacterDraws(page);
  await page.goto(`${base}/about`);
  await page.locator('.about-character[data-status="ready"]').waitFor({ timeout: 45000 });
  await page.waitForFunction(() => document.querySelector('.about-character-canvas').dataset.extraMotions === 'ready');
  assert.equal(await page.locator('.about-typed[data-type-state="pending"], .about-typed[data-type-state="typing"]').count(), 0, 'Reduced motion displays all copy immediately');
  assert.equal(await page.locator('.about-character-canvas').getAttribute('data-motion'), 'idle');
  assert.equal(await page.getByRole('button', { name: 'Say hello', exact: false }).isDisabled(), true);
  const still = await page.evaluate(() => window.__aboutDrawCalls);
  assert.ok(still > 0);
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => window.__aboutDrawCalls), still, 'Reduced motion stays still');
  await page.evaluate(() => {
    const panel = document.querySelector('#about-chapter-1');
    window.scrollTo({ top: panel.getBoundingClientRect().top + scrollY - 100, behavior: 'instant' });
  });
  await page.waitForFunction(() => document.querySelector('.about-character-canvas').dataset.framing === 'half-body');
  assert.equal(await page.locator('.about-character-canvas').getAttribute('data-motion'), 'idle');
  await reduced.close();
  console.log('Reduced motion: passed');

  const fallback = await browser.newContext();
  const failed = await fallback.newPage();
  await failed.route('**/cave/mei-casual.glb', route => route.abort());
  await failed.goto(`${base}/about`);
  await failed.locator('.about-character[data-status="error"]').waitFor();
  assert.ok(await failed.getByText('A big hello from NexaTech.').isVisible());
  await failed.locator('.about-hero .about-button').click();
  await failed.waitForURL('**/contact');
  await fallback.close();
  console.log('Model failure: readable fallback and contact navigation passed');
} finally {
  await browser.close();
}
