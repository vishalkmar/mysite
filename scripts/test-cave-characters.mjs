// Run against Vite: node scripts/test-cave-characters.mjs [origin]
import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import { chromium } from 'playwright';
import { GUIDE_CHARACTERS } from '../src/cave/characters.js';

const origin = process.argv[2] || 'http://127.0.0.1:5173';
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 1200, height: 800 } });
await context.route('**/src/cave/guide.js*', async route => {
  const response = await route.fetch();
  const source = (await response.text()).replace('return { frame, dispose };', `
    window.__guideQA = () => ({
      character, ready, animation: activeAction?.getClip().name,
      clips: Object.keys(actions), speaking, gesture, direction,
      audio: { src: audio.src, paused: audio.paused },
      height: new T.Box3().setFromObject(avatar).getSize(new T.Vector3()).y,
      smile: faces.map(mesh => mesh.morphTargetInfluences[mesh.morphTargetDictionary.mouthSmileLeft]),
      arm: bones.LeftArm?.getWorldPosition(new T.Vector3()).toArray(),
      hand: bones.LeftHand?.getWorldPosition(new T.Vector3()).toArray(),
      board: boards[currentStage].position.toArray(),
    });
    return { frame, dispose };`);
  assert.notEqual(source, await response.text(), 'test instrumentation installed');
  await route.fulfill({ response, body: source });
});
const page = await context.newPage();
const errors = [], requests = [], failures = [];
page.on('pageerror', error => errors.push(error.message));
page.on('request', request => requests.push(request.url()));
page.on('response', response => { if (response.status() >= 400 && response.url().startsWith(origin)) failures.push(response.url()); });
const getGuide = async () => {
  const frame = await (await page.waitForSelector('#cave-intro iframe')).contentFrame();
  await frame.waitForFunction(() => window.__guideQA?.().ready, null, { timeout: 60000 });
  return frame;
};
try {
  for (let index = 0; index <= GUIDE_CHARACTERS.length; index++) {
    requests.length = 0;
    // Include phone rendering in the sequence without resetting localStorage.
    if (index === 4) await page.setViewportSize({ width: 390, height: 844 });
    if (!index) await page.goto(origin, { waitUntil: 'domcontentloaded' });
    else await page.reload({ waitUntil: 'domcontentloaded' });
    const frame = await getGuide();
    const readyMs = await frame.evaluate(() => Math.round(performance.now()));
    const expected = GUIDE_CHARACTERS[index % GUIDE_CHARACTERS.length];
    await frame.evaluate(() => window.dispatchEvent(new WheelEvent('wheel')));
    await frame.waitForFunction(() => window.__guideQA().speaking);
    const guide = await frame.evaluate(() => window.__guideQA());
    assert.equal(guide.character.id, expected.id);
    assert.deepEqual(guide.clips.sort(), ['idle', 'talk', 'walk', 'wave']);
    assert.ok(guide.height > 2 && guide.height < 3.8, 'consistent guide scale');
    const audioPath = `/cave/audio/${expected.voice === 'male' ? 'male/' : ''}stage-0.wav`;
    assert.ok(guide.audio.src.endsWith(audioPath), `${expected.name}: matching gender audio`);
    assert.equal(guide.audio.paused, false);
    assert.deepEqual(requests.filter(url => url.endsWith('.glb')).map(url => new URL(url).pathname), [`/cave/${expected.id}.glb`], 'only the selected model downloads');
    assert.equal(await frame.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    if (index < GUIDE_CHARACTERS.length) {
      await page.screenshot({ path: path.join(os.tmpdir(), `cave-${expected.id}.png`) });
      await frame.evaluate(() => scrollTo({ top: innerHeight, behavior: 'instant' }));
      await frame.waitForFunction(() => window.__guideQA().animation === 'Talk' && window.__guideQA().gesture > .8 && window.__guideQA().speaking);
      const pose = await frame.evaluate(() => window.__guideQA());
      assert.ok(pose.smile.length && pose.smile.every(value => value > .3), 'facial expressions work');
      const arm = pose.arm.map((value, i) => pose.hand[i] - value);
      const target = pose.arm.map((value, i) => pose.board[i] - value);
      assert.ok(arm.reduce((sum, value, i) => sum + value * target[i], 0) > 0, 'hand points at board');
      await frame.evaluate(() => scrollTo({ top: innerHeight * 3, behavior: 'instant' }));
      await frame.waitForFunction(() => window.__guideQA().animation === 'Walk' && window.__guideQA().direction === -1);
      await frame.waitForFunction(() => window.__guideQA().animation === 'Talk');
      await frame.evaluate(() => scrollTo({ top: innerHeight, behavior: 'instant' }));
      await frame.waitForFunction(() => window.__guideQA().animation === 'Walk' && window.__guideQA().direction === 1);
      await frame.waitForFunction(() => window.__guideQA().animation === 'Talk');
    }
    const metrics = await frame.evaluate(async () => {
      const samples = [];
      let last = performance.now();
      for (let i = 0; i < 60; i++) {
        await new Promise(requestAnimationFrame);
        const now = performance.now();
        samples.push(now - last);
        last = now;
      }
      samples.sort((a, b) => a - b);
      const model = performance.getEntriesByType('resource').find(entry => entry.name.endsWith('.glb'));
      return { modelMB: +(model.decodedBodySize / 1e6).toFixed(2), modelLoadMs: Math.round(model.duration), medianFrameMs: +samples[30].toFixed(1), p95FrameMs: +samples[57].toFixed(1) };
    });
    console.log(`PASS ${expected.name}: rotation, ${expected.voice} playback, model, rig and layout`, { readyMs, ...metrics });
  }
  await page.locator('#cave-intro > button').click();
  await page.locator('#root h1').waitFor();
  assert.equal(await page.locator('#root').evaluate(root => root.inert), false);
  // Skipped intro and direct service navigation do not consume rotation slots.
  const next = await page.evaluate(() => localStorage.getItem('nexa:cave:next-guide'));
  await page.goto(`${origin}/?intro=skip`);
  await page.locator('#root h1').waitFor();
  assert.equal(await page.locator('#cave-intro iframe').count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem('nexa:cave:next-guide')), next);
  await page.goto(`${origin}/webdevelopment`);
  await page.locator('#root h1').waitFor();
  assert.equal(await page.locator('#cave-intro iframe').count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem('nexa:cave:next-guide')), next);
  await page.evaluate(() => localStorage.setItem('nexa:cave:next-guide', 'bad-value'));
  await page.goto(origin);
  let frame = await getGuide();
  assert.equal((await frame.evaluate(() => window.__guideQA())).character.name, 'Mei');
  // Denied storage should never prevent the intro from loading.
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } }));
  await page.reload();
  frame = await getGuide();
  assert.equal((await frame.evaluate(() => window.__guideQA())).character.name, 'Mei');
  assert.deepEqual(errors, []);
  assert.deepEqual(failures, []);
  console.log('PASS: wraparound, mobile, skip, service navigation, corrupt/blocked storage and no page errors');
} finally {
  await browser.close();
}
