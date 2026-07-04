# Corivue

Corivue is a women's health companion app paired with a smart intravaginal sensor. The sensor continuously measures core body temperature and pH, and the app turns those readings into cycle, fertility, and ovulation insights — going beyond what manual period-tracking apps can offer, while keeping a person's reproductive health data under their own control.

> **Status:** active development. The app currently runs against a mock data/service layer (`USE_MOCKS = true` in `src/config.ts`) so the full UI and flows can be built and tested before the real BLE hardware and backend API are wired in.

## Features

- **Cycle tracking & predictions** — current phase, fertile window, and next-period/ovulation estimates on the home dashboard
- **Device pairing** — BLE pairing flow, insertion guide, live temperature/pH readings, and 2-point sensor calibration
- **Trends** — temperature and pH history charts with cycle-phase overlay and per-reading detail
- **Logging** — period start/end with flow level, symptoms, mood, and free-text notes, on a monthly calendar
- **Smart notifications** — fertile-window, pH-nudge, low-battery, and sync alerts, each individually toggleable
- **Clinician sharing** — exports a clinical summary as a [FHIR](https://www.hl7.org/fhir/) bundle so it's compatible with clinical systems
- **Privacy controls** — granular per-category consent, plus self-service data export and deletion
- **Multi-language** — English, French, Arabic, Dutch, and German, including RTL support
- **Responsive** — tuned for both phone and tablet screens, with safe-area-aware layouts

## Tech stack

- [React Native](https://reactnative.dev) 0.86 (New Architecture) + TypeScript
- [React Navigation](https://reactnavigation.org) (native-stack + bottom-tabs)
- [Zustand](https://github.com/pmndrs/zustand) for local app state
- [TanStack Query](https://tanstack.com/query) for data fetching/caching
- [react-native-svg](https://github.com/software-mansion/react-native-svg) + [react-native-gifted-charts](https://github.com/Abhinandan-Kushwaha/react-native-gifted-charts) for the cycle ring and trend charts
- [lucide-react-native](https://lucide.dev) for iconography
- [dayjs](https://day.js.org) for date handling

## Project structure

```
src/
  app/            # Navigation setup (tab navigator, device stack, root stack)
  components/     # Shared UI primitives (Button, Card, Screen, Icon, charts, ...)
  screens/        # Feature screens, grouped by area (device/, onboarding, etc.)
  hooks/          # React Query hooks per domain (cycle, device, logs, notifications, ...)
  services/       # Service layer — mock/ implementations today, api/ for the real backend
  store/          # Zustand stores (auth, onboarding, device, locale, notification prefs)
  i18n/           # Translation strings, grouped by screen area, per language
  theme/          # Design tokens (colors, spacing, typography)
  utils/          # Responsive scaling, cycle math, formatters, FHIR builder
```

## Getting started

> Make sure you've completed the React Native [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide first.

Install dependencies:

```sh
npm install
```

### Run on Android

```sh
npm run android
```

### Run on iOS

Install CocoaPods dependencies (first run, or after updating native deps):

```sh
bundle install
bundle exec pod install
```

Then:

```sh
npm run ios
```

### Other scripts

```sh
npm start       # Metro dev server
npm run lint    # ESLint
npm run typecheck  # TypeScript, no emit
npm test        # Jest
```

## Switching off mock mode

All data currently comes from an in-memory mock service layer (`src/services/mock`), so the app is fully usable without the physical sensor or a live backend. To integrate the real platform:

1. Set `USE_MOCKS = false` in `src/config.ts`
2. Point `API_BASE_URL` / `ORG_NAME` at the real gateway
3. Wire up the actual BLE module in place of `MockDeviceService`
