# Vendora Demo Screenshots

Design-faithful phone-frame screenshots for **every customer app screen**, for **Android** and **iOS**.

> App source under `src/` was **not modified**. Everything lives in `demo/`.

## Folder layout

```
demo/
├── gallery/                 # Interactive preview (open in browser)
│   └── index.html
├── screenshots/
│   ├── android/             # 24 Android-framed screens
│   └── ios/                 # 24 iOS-framed screens (Dynamic Island)
├── scripts/
│   ├── capture-gallery.cjs  # Regenerates PNG screenshots
│   └── capture-android.ps1  # Optional: adb capture from emulator
└── README.md
```

## Screens (24 × 2 platforms = 48 images)

| # | File | Screen |
|---|------|--------|
| 01 | `01-splash.png` | Splash |
| 02 | `02-login.png` | Login |
| 03 | `03-register.png` | Register |
| 04 | `04-otp.png` | OTP Verification |
| 05 | `05-forgot-password.png` | Forgot Password |
| 06 | `06-home.png` | Marketplace Home |
| 07 | `07-categories.png` | Categories |
| 08 | `08-search.png` | Search |
| 09 | `09-product-list.png` | Product Listing |
| 10 | `10-product-details.png` | Product Details |
| 11 | `11-vendor-store.png` | Vendor Store |
| 12 | `12-wishlist.png` | Wishlist |
| 13 | `13-cart.png` | Multi-vendor Cart |
| 14 | `14-checkout.png` | Checkout |
| 15 | `15-payment.png` | Payment |
| 16 | `16-order-confirmation.png` | Order Confirmation |
| 17 | `17-order-history.png` | Order History |
| 18 | `18-order-details.png` | Order Details |
| 19 | `19-tracking.png` | Tracking Timeline |
| 20 | `20-profile.png` | Profile / Account |
| 21 | `21-addresses.png` | Addresses |
| 22 | `22-wallet.png` | Wallet |
| 23 | `23-notifications.png` | Notifications |
| 24 | `24-settings.png` | Settings |

## Browse

Open `demo/gallery/index.html` in a browser to flip through screens and platforms.

Open any PNG under:

- `demo/screenshots/android/`
- `demo/screenshots/ios/`

## Regenerate screenshots

```bash
cd demo
npm install
npx playwright install chromium
node scripts/capture-gallery.cjs
```

## Notes

- **iOS Simulator** is not available on Windows; iOS images use the same Vendora UI in an iPhone frame.
- **Android emulator** native capture script is available at `scripts/capture-android.ps1` once the app APK is installed on a device/emulator.
- Visual language matches the app design tokens (forest green `#0D3B2E`, accent `#FF6B1A`).
