/**
 * Build labeled montage sheets for Android and iOS screenshots (ascending order).
 * Output: demo/screenshots/android-all-screens.png, ios-all-screens.png
 */
const {chromium} = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'screenshots');

const SCREENS = [
  ['01-splash', 'Splash'],
  ['02-login', 'Login'],
  ['03-register', 'Register'],
  ['04-otp', 'OTP Verification'],
  ['05-forgot-password', 'Forgot Password'],
  ['06-home', 'Home'],
  ['07-categories', 'Categories'],
  ['08-search', 'Search'],
  ['09-product-list', 'Product Listing'],
  ['10-product-details', 'Product Details'],
  ['11-vendor-store', 'Vendor Store'],
  ['12-wishlist', 'Wishlist'],
  ['13-cart', 'Cart'],
  ['14-checkout', 'Checkout'],
  ['15-payment', 'Payment'],
  ['16-order-confirmation', 'Order Confirmation'],
  ['17-order-history', 'Order History'],
  ['18-order-details', 'Order Details'],
  ['19-tracking', 'Tracking'],
  ['20-profile', 'Profile'],
  ['21-addresses', 'Addresses'],
  ['22-wallet', 'Wallet'],
  ['23-notifications', 'Notifications'],
  ['24-settings', 'Settings'],
];

function buildHtml(platform) {
  const cards = SCREENS.map(([id, title], i) => {
    const src = path
      .join(OUT, platform, `${id}.png`)
      .replace(/\\/g, '/');
    return `
      <figure class="card">
        <div class="order">${String(i + 1).padStart(2, '0')}</div>
        <img src="file:///${src}" alt="${title}" />
        <figcaption>
          <span class="name">${title}</span>
          <span class="file">${id}</span>
        </figcaption>
      </figure>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: #0f1419;
    color: #f4f6f8;
    padding: 48px 40px 56px;
    width: 3200px;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 36px;
    padding-bottom: 24px;
    border-bottom: 1px solid #2a323c;
  }
  h1 {
    font-size: 42px;
    font-weight: 800;
    letter-spacing: -0.5px;
  }
  .meta {
    text-align: right;
    color: #9aa3b0;
    font-size: 18px;
    line-height: 1.5;
  }
  .brand {
    color: #5fba97;
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin-bottom: 8px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 28px 24px;
  }
  .card {
    background: #1a2129;
    border-radius: 18px;
    padding: 16px 14px 14px;
    position: relative;
    border: 1px solid #273039;
  }
  .order {
    position: absolute;
    top: 10px;
    left: 10px;
    z-index: 2;
    background: #0d3b2e;
    color: #fff;
    font-size: 13px;
    font-weight: 800;
    min-width: 34px;
    height: 34px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    box-shadow: 0 4px 12px rgba(0,0,0,.35);
  }
  img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 12px;
    background: #eef0f3;
  }
  figcaption {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }
  .name {
    font-size: 16px;
    font-weight: 700;
    color: #f7f8fa;
  }
  .file {
    font-size: 12px;
    color: #7a8494;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
</style>
</head>
<body>
  <header>
    <div>
      <div class="brand">Vendora Customer App</div>
      <h1>${platform === 'android' ? 'Android' : 'iOS'} — All Screens</h1>
    </div>
    <div class="meta">
      24 screens · ascending order<br/>
      Demo screenshot montage
    </div>
  </header>
  <div class="grid">
    ${cards}
  </div>
</body>
</html>`;
}

async function capturePlatform(browser, platform) {
  const htmlPath = path.join(OUT, `_${platform}-montage.html`);
  fs.writeFileSync(htmlPath, buildHtml(platform), 'utf8');

  const page = await browser.newPage({
    viewport: {width: 3200, height: 2400},
    deviceScaleFactor: 1,
  });

  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), {
    waitUntil: 'networkidle',
  });
  await page.waitForTimeout(500);

  const body = await page.$('body');
  const box = await body.boundingBox();
  await page.setViewportSize({
    width: Math.ceil(box.width),
    height: Math.ceil(box.height) + 20,
  });
  await page.waitForTimeout(200);

  const outFile = path.join(OUT, `${platform}-all-screens.png`);
  await page.screenshot({
    path: outFile,
    fullPage: true,
    type: 'png',
  });
  await page.close();
  fs.unlinkSync(htmlPath);
  console.log('saved', outFile);
}

async function main() {
  const browser = await chromium.launch({headless: true});
  await capturePlatform(browser, 'android');
  await capturePlatform(browser, 'ios');
  await browser.close();
  console.log('\nDone.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
