// Run against `npm run dev`: node scripts/test-cave.mjs [origin]
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = process.argv[2] || 'http://127.0.0.1:5173';
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
// Read the actual rig in this test only; no debug scene globals ship to visitors.
await context.route('**/src/cave/guide.js*', async route => {
  const response = await route.fetch();
  const source = (await response.text()).replace('return { frame, dispose };', `
    window.__guideQA = () => ({
      direction, moving: document.body.dataset.guideMotion,
      position: guide.position.toArray(), yaw: guide.rotation.y,
      animation: activeAction?.getClip().name, gesture, speaking,
      audio: { src: audio.src, paused: audio.paused, duration: audio.duration },
      smile: faces.map(mesh => mesh.morphTargetInfluences[mesh.morphTargetDictionary.mouthSmileLeft]),
      arm: bones.LeftArm?.getWorldPosition(new T.Vector3()).toArray(),
      hand: bones.LeftHand?.getWorldPosition(new T.Vector3()).toArray(),
      board: boards[currentStage].position.toArray(),
      forward: route(sideOffset, -1.22, lastZ - 4.8 + direction).sub(guide.position).normalize().toArray(),
    });
    return { frame, dispose };`);
  await route.fulfill({ response, body: source });
});
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const settle = (frame, stage) => frame.waitForFunction(expected => document.body.dataset.guideMotion === 'presenting' && document.querySelector('#guide-caption').textContent && document.querySelector('#stage').textContent.startsWith(String(expected).padStart(2, '0')), stage, { timeout: 30000 });
try {
  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  const iframe = await page.waitForSelector('#cave-intro iframe');
  const frame = await iframe.contentFrame();
  await frame.waitForFunction(() => document.querySelector('#guide-status').textContent.includes('Your lab guide'), null, { timeout: 60000 });
  assert.equal(await frame.locator('#avatar-file').count(), 0, 'no manual model upload');
  assert.equal(await frame.locator('#guide-controls').isVisible(), false, 'tour controls and guide label are hidden');
  assert.equal(await frame.locator('#tour').innerText(), 'Pause tour', 'tour starts automatically');
  await frame.waitForFunction(() => document.querySelector('#voice').textContent === 'Enable voice' || window.__guideQA().speaking, null, { timeout: 15000 });
  await frame.locator('canvas').click({ position: { x: 20, y: 150 } });
  await frame.waitForFunction(() => window.__guideQA().speaking);
  assert.match((await frame.evaluate(() => window.__guideQA())).audio.src, /stage-0\.wav$/);
  await frame.evaluate(() => window.dispatchEvent(new WheelEvent('wheel')));
  await frame.evaluate(() => scrollTo({ top: innerHeight, behavior: 'instant' }));
  await settle(frame, 1);
  await frame.waitForFunction(() => window.__guideQA().gesture > .8 && window.__guideQA().speaking);
  const presentation = await frame.evaluate(() => window.__guideQA());
  assert.equal(presentation.animation, 'Talk');
  assert.ok(presentation.smile.every(value => value > .3), 'smile is applied to the actual face mesh');
  const arm = presentation.arm.map((v, i) => presentation.hand[i] - v);
  const target = presentation.arm.map((v, i) => presentation.board[i] - v);
  assert.ok(arm.reduce((sum, v, i) => sum + v * target[i], 0) > 0, 'hand extends towards board');
  await frame.evaluate(() => scrollTo({ top: innerHeight * 3, behavior: 'instant' }));
  await settle(frame, 3);
  await frame.evaluate(() => scrollTo({ top: innerHeight, behavior: 'instant' }));
  await frame.waitForFunction(() => {
    const pose = window.__guideQA();
    return pose.direction === 1 && pose.animation === 'Walk' && Math.sin(pose.yaw) * pose.forward[0] + Math.cos(pose.yaw) * pose.forward[2] > .8;
  }, null, { timeout: 15000 });
  await settle(frame, 1);
  console.log('PASS: automatic local avatar, female audio activation, smile, board gesture and forward-facing return walk');

  // Resume from the final board: the automatic tour must cross the portal itself.
  await frame.evaluate(() => scrollTo({ top: innerHeight * 6, behavior: 'instant' }));
  await settle(frame, 6);
  // Exercise the existing controller's resume path without showing its hidden UI.
  await frame.locator('#voice').dispatchEvent('click');
  await frame.locator('#tour').dispatchEvent('click');
  await page.waitForFunction(() => !document.querySelector('#cave-intro'), null, { timeout: 90000 });
  assert.equal(await page.locator('#root').evaluate(root => root.inert), false);
  assert.equal(await page.evaluate(() => scrollY), 0);
  await page.locator('#root h1').waitFor();
  console.log('PASS: automatic portal completion opens the existing landing page and restores scrolling');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  const mobile = await (await page.waitForSelector('#cave-intro iframe')).contentFrame();
  await mobile.waitForFunction(() => document.querySelector('#guide-status').textContent.includes('Your lab guide'), null, { timeout: 60000 });
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.locator('#cave-intro > button').click();
  await page.locator('#root h1').waitFor();
  assert.equal(await page.locator('#cave-intro').count(), 0);
  // Internal navigation and direct service links must not replay the tour.
  await page.locator('a[href="/contact"]').first().evaluate(a => a.click());
  await page.waitForURL('**/contact');
  assert.equal(await page.locator('#cave-intro').count(), 0);
  await page.goto(`${origin}/webdevelopment`, { waitUntil: 'domcontentloaded' });
  await page.locator('#root h1').waitFor();
  assert.equal(await page.locator('#cave-intro').count(), 0);
  console.log('PASS: mobile layout, skip, replay on reload and service navigation');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
