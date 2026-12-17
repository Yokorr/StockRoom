# StockRoom

Manage a small IT inventory locally. Inspect records, categories and availability, then add or edit equipment. A full reload restores the six original records.

[Read the practical exam](EXAM.md) for the five editable files, marking criteria and submission instructions.

## Installation and launch

Use Node.js 24 and npm 11 with an Android emulator or device running Expo Go for SDK 58. From the directory containing package.json run the following commands.

~~~sh
npm ci
npx expo start
~~~

Press a for Android or scan the QR code on the same network. Use npx expo start --clear after stopping Metro if the cache is stale. Alternatively run npm run android. When switching copies, stop the previous Metro process first. If dependencies are missing, verify node -v and rerun npm ci.

## Project map

- App.tsx owns navigation and state. index.ts registers the app.
- src/models and src/data define types, categories and initial stock.
- src/theme.ts and src/components provide visuals, form controls, rows and the picker.
- src/screens contains inventory, details, editing and independent Checks.
- src/inventory.ts defines form initialization and collection updates.

## Local checks

~~~sh
npx expo lint
npx tsc --noEmit
npx expo export --platform android
~~~

