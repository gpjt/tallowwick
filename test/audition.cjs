// From the site root: node test/audition.cjs
// The Music Room is standalone. This exercises the page with no site server.
const { launch } = require('wwwad-core/test/tools/browser.cjs');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');

(async () => {
  const browser = await launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.goto(pathToFileURL(resolve(__dirname,'../audition/index.html')).href);
    assert.deepEqual(await page.evaluate(() => [score.bars, score.length, score.attacks.length]), [43,696,837]);
    await page.click('#playback');
    await page.evaluate(() => {
      const meter = player.ctx.createAnalyser();
      player.master.connect(meter);
      const samples = new Float32Array(meter.fftSize);
      window.signal = () => {
        meter.getFloatTimeDomainData(samples);
        return samples.some(x => Math.abs(x) > .005);
      };
    });
    await page.waitForFunction(() => player.position > .2 && signal());
    await page.click('#playback');
    await page.click('#restart');
    assert.equal(await page.evaluate(() => player.position), 0);
    await page.keyboard.press('ArrowRight');
    await page.click('#faster');
    await page.click('#lutes');
    assert.deepEqual(await page.evaluate(() => [player.position, player.tempo, player.lutes]), [16,58,true]);
    await page.click('#playback');
    await page.waitForFunction(() => player.position > 16.3 && signal());
    await page.click('#mixed');
    assert(await page.evaluate(() => !player.lutes && player.playing && player.position >= 16));
    await page.locator('.solo').nth(1).click();
    await page.locator('.solo').nth(2).click();
    await page.locator('.mute').nth(1).click();
    assert.deepEqual(await page.evaluate(() => player.mix), [0,0,1,0]);
    await page.click('#reset');
    assert.deepEqual(await page.evaluate(() => player.mix), [1,1,1,1]);
    await page.click('#repeat');
    await page.evaluate(() => seek(score.length - 1));
    await page.waitForFunction(() => player.position < 8 && player.playing);
    await page.click('#repeat');
    await page.evaluate(() => seek(score.length - 1));
    await page.waitForFunction(() => !player.playing && player.position === score.length);
    assert.deepEqual(errors, []);
    console.log('Both arrangements, audio output, transport, mixer and looping passed.');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
