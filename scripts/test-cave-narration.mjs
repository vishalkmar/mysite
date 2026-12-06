// Run with the dev server available: node scripts/test-cave-narration.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = process.argv[2] || 'http://127.0.0.1:5173';
const male = process.argv[3] === 'male';
const audioPrefix = `/cave/audio/${male ? 'male/' : ''}`;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=user-gesture-required'] });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(({ male }) => {
    if (window === window.top) localStorage.setItem('nexa:cave:next-guide', male ? '2' : '0');
    window.voiceStarts = [];
    const originalPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      const player = this;
      window.narrationPlayer = player;
      return originalPlay.call(player).then(() => {
        window.voiceStarts.push({ src: player.currentSrc, at: performance.now() });
      });
    };
  }, { male });
  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  const frame = await (await page.waitForSelector('#cave-intro iframe')).contentFrame();
  await frame.waitForFunction(() => document.querySelector('#guide-status').textContent.includes('Your lab guide'), null, { timeout: 60000 });
  await frame.waitForFunction(() => window.narrationPlayer);
  // A real user gesture unlocks sound; no visible voice button is needed.
  await frame.locator('canvas').click({ position: { x: 20, y: 180 } });
  const started = (stage, count = 1) => frame.waitForFunction(({ stage, count }) => window.voiceStarts.filter(event => event.src.endsWith(`/stage-${stage}.wav`)).length >= count, { stage, count }, { timeout: 15000 });
  const near = (stage, offset = .22) => frame.evaluate(({ stage, offset }) => window.scrollTo(0, innerHeight * (stage + offset)), { stage, offset });
  await started(0);
  assert.equal(await frame.locator('#guide-caption').isVisible(), false, 'spoken narration has no visible subtitle overlay');
  for (let stage = 1; stage <= 6; stage++) {
    // Deliberately stop away from the exact anchor: this failed before the fix.
    await near(stage, stage === 6 ? -.22 : .22);
    await started(stage);
    assert.equal(await frame.evaluate(() => window.narrationPlayer.paused), false);
    assert.ok((await frame.evaluate(() => window.narrationPlayer.src)).includes(audioPrefix), 'voice matches character gender on every board');
    console.log(`PASS: board ${stage} narration plays near its anchor`);
  }
  await near(2);
  await started(2, 2);
  const before = await frame.evaluate(() => ({ count: window.voiceStarts.length, time: window.narrationPlayer.currentTime }));
  // Trackpad jitter inside the same zone must neither interrupt nor replay audio.
  await frame.evaluate(async () => {
    for (let i = 0; i < 12; i++) {
      scrollTo(0, innerHeight * (2.22 + (i % 2 ? .025 : -.025)));
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  });
  const after = await frame.evaluate(() => ({ count: window.voiceStarts.length, time: window.narrationPlayer.currentTime, paused: window.narrationPlayer.paused }));
  assert.equal(after.count, before.count);
  assert.equal(after.paused, false);
  assert.ok(after.time > before.time, 'audio continues through small scroll movements');
  await near(4, -.22);
  await started(4, 2);
  await near(2, -.22);
  await started(2, 3);
  console.log('PASS: narration survives scroll jitter and replays when revisiting from either direction');

  // A slow old request must never play after the visitor has reached a new board.
  await page.route(`**${audioPrefix}stage-3.wav`, async route => {
    await new Promise(resolve => setTimeout(resolve, 1800));
    await route.continue().catch(() => {});
  });
  const stage3Before = await frame.evaluate(() => window.voiceStarts.filter(event => event.src.endsWith('/stage-3.wav')).length);
  await near(3);
  await frame.waitForFunction(() => window.narrationPlayer.src.endsWith('/stage-3.wav'));
  await near(5);
  await started(5, 2);
  await page.waitForTimeout(2000);
  assert.equal(await frame.evaluate(() => window.voiceStarts.filter(event => event.src.endsWith('/stage-3.wav')).length), stage3Before);
  assert.match(await frame.evaluate(() => window.narrationPlayer.src), /stage-5\.wav$/);
  console.log('PASS: delayed audio from a previous board is cancelled');
  await page.locator('#cave-intro > button').click();
  await page.locator('#root h1').waitFor();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
