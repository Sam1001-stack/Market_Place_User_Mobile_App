# Vendora — Customer Marketplace App

Production-oriented **React Native CLI** (TypeScript) customer app for a multi-vendor eCommerce marketplace.

Brand: **Vendora** · Stack: RN 0.76 · React Navigation · TanStack Query · Zustand · React Hook Form + Zod

## Features

- Email auth (mock), OTP & forgot-password screens, secure token storage (Keychain)
- Marketplace home: banners, categories, vendors, featured / trending / recommended
- Product discovery, variants, reviews, vendor stores
- Search with suggestions, filters & sorting
- Multi-vendor cart (grouped by vendor), coupons, checkout & payment options (card / wallet / PayPal / COD)
- Orders, live tracking timeline, wishlist
- Wallet, notifications, addresses, settings (light/dark theme)
- Offline awareness (NetInfo), deep links (`vendora://`), skeleton & empty states

## Architecture

```
src/
├── app/           # Navigation + providers
├── core/          # API client, config, secure storage, types
├── data/          # Mock catalog (swap for real API)
├── features/      # Feature modules (auth, home, cart, orders, …)
└── shared/        # Design tokens, theme, UI kit, hooks, utils
```

## Prerequisites

- Node.js ≥ 18 (20 recommended)
- JDK 17 (Android)
- Android Studio / Xcode for device or emulator builds
- CocoaPods (iOS)

## Setup

```bash
npm install --legacy-peer-deps
```

### Android

Vector icons are linked via `fonts.gradle` in `android/app/build.gradle`.

```bash
npm start
npm run android
```

### iOS

```bash
cd ios && pod install && cd ..
npm run ios
```

## Demo login

Any valid email + password (≥ 6 chars) signs you in against the mock API.

Try: `alex.morgan@email.com` / `password`

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Metro bundler |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |

## Environment

See `.env.example`. Mock mode is enabled by default in `src/core/config/env.ts` (`USE_MOCK: true`). Point `API_URL` at your backend and flip `USE_MOCK` when integrating live services.

## Design system

Forest green (`#0D3B2E`) + amber accent (`#FF6B1A`) on a cool neutral canvas. Tokens live in `src/shared/theme/tokens.ts` with light/dark themes via `ThemeProvider`.

## Production checklist

- [ ] Replace mock services in `src/core/api/services.ts` with real endpoints
- [ ] Configure Stripe / PayPal / regional gateways
- [ ] Add Firebase Cloud Messaging
- [ ] Wire Sentry / analytics
- [ ] Generate release keystores & App Store / Play credentials
- [ ] Enable CI (`.github/workflows/ci.yml`)

## License

Private — Marketplace platform customer application.
