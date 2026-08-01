/**
 * Capture Vendora demo screens for Android + iOS phone frames.
 * Does not modify application source — only writes under demo/screenshots.
 *
 * Run from demo/: node scripts/capture-gallery.cjs
 */
const {chromium} = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..', '..');
const GALLERY = path.join(ROOT, 'demo', 'gallery', 'index.html');
const OUT = path.join(ROOT, 'demo', 'screenshots');

const SCREENS = [
  '01-splash',
  '02-login',
  '03-register',
  '04-otp',
  '05-forgot-password',
  '06-home',
  '07-categories',
  '08-search',
  '09-product-list',
  '10-product-details',
  '11-vendor-store',
  '12-wishlist',
  '13-cart',
  '14-checkout',
  '15-payment',
  '16-order-confirmation',
  '17-order-history',
  '18-order-details',
  '19-tracking',
  '20-profile',
  '21-addresses',
  '22-wallet',
  '23-notifications',
  '24-settings',
];

async function main() {
  for (const platform of ['android', 'ios']) {
    fs.mkdirSync(path.join(OUT, platform), {recursive: true});
  }

  const browser = await chromium.launch({headless: true});
  const page = await browser.newPage({
    viewport: {width: 1100, height: 1100},
    deviceScaleFactor: 2,
  });

  const fileUrl = 'file:///' + GALLERY.replace(/\\/g, '/');
  await page.goto(fileUrl, {waitUntil: 'domcontentloaded'});

  await page.addStyleTag({
    content: `
      body > h1, body > .sub, body > .controls { display: none !important; }
      body { background: #e8eaed !important; padding: 40px !important; }
      .stage { min-height: auto !important; padding: 0 !important; }
    `,
  });

  for (const platform of ['android', 'ios']) {
    await page.evaluate(p => window.setDemoPlatform(p), platform);
    for (let i = 0; i < SCREENS.length; i++) {
      await page.evaluate(idx => window.goScreen(idx), i);
      await page.waitForTimeout(180);
      const phone = page.locator('#phone');
      const file = path.join(OUT, platform, `${SCREENS[i]}.png`);
      await phone.screenshot({path: file, type: 'png'});
      console.log('saved', platform, SCREENS[i]);
    }
  }

  await browser.close();
  console.log('\nAll screenshots written to', OUT);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
