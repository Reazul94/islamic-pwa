# Noor Al-Hayah — Complete Islamic Lifestyle Super App

An offline-first, privacy-first Islamic Lifestyle Super App monorepo supporting **Web PWA** (`apps/web`), **Android & iOS** (`apps/mobile` via React Native + Expo), and shared domain logic (`packages/*`).

## Monorepo Structure

```text
islamic-super-app/
├── apps/
│   ├── web/                # React 18 + Vite + Tailwind CSS + Dexie.js + Vite-PWA
│   └── mobile/             # React Native + Expo Router + TypeScript + Expo SQLite
├── packages/
│   ├── core/               # Shared Adhan prayer calculations, Qibla, Hijri/Bengali dates, Zakat
│   ├── data/               # Bundled offline JSON datasets & provenance metadata
│   ├── localization/       # Centralized EN / BN / AR (RTL) translations
│   ├── types/              # Shared TypeScript interfaces
│   └── utils/              # Shared search & formatting utilities
└── package.json
```

## Key Features Implemented

- **Dynamic Prayer Times & Sun-Path Arc**: Powered by `adhan` (`@islamic/core`), supporting Hanafi, Shafi, Maliki, Hanbali, and Jafari Madhhabs, 10 calculation methods, and manual adjustments.
- **26 Dynamic Color Palettes + Light/Dark Mode**: Independent Light/Dark toggle persisted in `localStorage`.
- **Daily Islamic Reflections**: Collapsible daily Quranic verse, Prophetic Hadith, and Dua cards with offline date-based rotation.
- **Ilm (Knowledge)**: Quran Explorer (114 Surahs), Mushaf Mode, Hadith Explorer (Sihah Sittah), Hisnul Muslim (`/hisnul-muslim`), and Kids Academy (`/kids`).
- **Amal (Worship)**: Daily Salah Tracker, Digital Tasbih with haptic feedback, Dua Explorer, Ramadan Manager (`/ramadan`), and Hajj & Umrah Guide (`/hajj`).
- **Service & Other**: Zakat Calculator (`/zakat`), Masayel (`/masayel`), Qibla Compass (`/compass`), 99 Names of Allah (`/names`), Islamic Calendar (`/calendar`), and Backup/Restore JSON utilities.

## Running Locally

### Web PWA
```bash
npm run dev:web
```
Or build & preview production PWA:
```bash
npm run build:web
npm run preview:web
```

### Core Unit Tests
```bash
npm test
```

### Mobile (Expo Android / iOS)
```bash
npm run dev:mobile
# or inside apps/mobile:
npx expo run:android
npx expo run:ios
```

## Datasets & Content Provenance

Bundled JSON datasets in `packages/data/` provide instant offline availability. Complete external collections (full 6,236-ayah Tanzil/Quran.com editions and full Sihah Sittah volumes) retain their respective scholarly licenses and can be imported via the offline storage pipeline.

## License & Copyright

`License & Copyright © 2026 Reazul. All Rights Reserved. Licensed under the MIT License.`

*(Third-party Quranic scripts, translations, Hadith texts, and fonts remain under their respective original licenses.)*
