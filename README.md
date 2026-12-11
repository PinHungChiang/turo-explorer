# Turo Explorer

An Expo SDK 57 and TypeScript classroom recreation based on three supplied Turo mobile screenshots. Seven functional screens combine five floating bottom tabs with a vehicle-details and checkout stack. Dark mode is the initial theme to match the references.

## Start

Use Node.js 22.13 or newer. Open this folder in VS Code:

```sh
npm ci
npx expo start --clear
```

Press `w` for the browser preview. A compatible Expo Go or development build can open the QR code. Keep the terminal running. If Expo Go reports an SDK mismatch, use a compatible version or development build.

This revision changes the entry point to `expo-router/entry`. Extract it into a new folder rather than combining it with the previous project. Then install dependencies using the included lockfile.

## Screens and interactions

| Screen | Navigation | Behavior |
| --- | --- | --- |
| Search | Tab | Horizontal recent cars and airport recommendations, text search, destination filters, budget filtering, vehicle selection |
| Favorites | Tab | Calgary list, stable vehicle IDs, remove/add favorites, list settings, trip dates, view details |
| Trips | Tab | Local demo bookings, vehicle details, cancel/keep confirmation |
| Inbox | Tab | Local demo message composer; sends no external messages |
| More | Tab | Profile editing with validation, saved counts, light/dark toggle |
| Vehicle details | Stack | Typed vehicle ID, features, specs, favorite toggle, share action, editable booking flow |
| Checkout | Stack | Date validation, 1–14 days, fee/tax breakdown, demo confirmation, return to Trips |

All routes live together in the top-level `app/` directory, following Expo Router convention. The root `app/_layout.tsx` defines the Stack; `app/(tabs)/_layout.tsx` defines the five Tabs (with icons and labels) rendered through the custom floating tab bar; `app/vehicle/[vehicleId].tsx` and `app/checkout/[vehicleId].tsx` are stack screens that receive the vehicle ID as a route parameter. Each route file contains its own screen implementation.

## Project structure

```
app/                      Expo Router routes (all navigation lives here)
  _layout.tsx             Root stack: (tabs) + vehicle details + checkout
  (tabs)/                 Search, Favorites, Trips, Inbox, More
  vehicle/[vehicleId].tsx Vehicle details (stack)
  checkout/[vehicleId].tsx Checkout (stack)
src/
  components/             Reusable components, one per file
    ui/                   Shared primitives: Icon, Screen, Heading,
                          Button, EmptyState, SectionTitle
  context/AppContext.tsx  Theme, favorites, bookings, profile + persistence
  data/vehicles.ts        Demo vehicle listings
  utils/booking.ts        Pricing and date logic
  theme.ts                Light/dark colour palettes
  types.ts                Shared TypeScript models
```

Imports from `src/` use the `@/` path alias (configured in `tsconfig.json`), e.g. `import { useApp } from '@/context/AppContext'`.

## Component organization

- One component per file, each with typed props. Reusable components live in `src/components/`; small shared primitives live in `src/components/ui/` and are re-exported from its `index.ts`.
- `VehicleCard` renders search results; `RecommendationCard` (compact and full layouts) plus `RecommendationSection` build the Search tab's horizontal rails; `FavoriteVehicleCard` renders the Favorites list.
- `BookingCard` isolates trip and cancel-confirmation UI; `PriceSummary` keeps pricing presentation separate from checkout behavior; `SpecChip` and `MessageBubble` are the repeated rows on the details and inbox screens.
- `FloatingTabBar` owns the five-tab presentation and uses the navigator's tab-press events.
- Screen-only helpers that are not reused (for example the profile `StatItem`) stay in their route file.
- `AppContext` owns favorites, bookings, profile and theme, with AsyncStorage hydration and persistence.

Icons come from Ionicons through `@expo/vector-icons`. All list keys use stable item IDs or unique feature labels, never array indexes. Large screen sections are organized into components rather than a single JSX block.

## References

The original screenshots are included under `reference/`:

1. `01-search.jpg`: dark Search home with recent cars and airport recommendations.
2. `02-vehicle-details.jpg`: Hyundai Elantra Hybrid details with specs, trip dates and sticky price bar.
3. `03-favorites.jpg`: Calgary list with Ford Mustang and floating navigation.

Reference text, colors, layout structure and car photos inform the implementation. Reference photos were cropped from the supplied images for educational use. Native status bars, iOS glass effects and exact font metrics differ by platform. Only one actual photo is available per demo vehicle; the photo count is therefore honestly shown as `1 of 1`. No claim of measured 80% similarity is made. See `docs/REFERENCE_COMPARISON.md` for the comparison and `docs/app-screenshots/` for implementation previews.

## Demo data and storage

The first launch shows one saved Mustang, as in the reference. Other listing specifications, hosts and prices are illustrative. The reference's static October 23–26 dates appear on details; checkout accepts your own valid dates. The flat $15 fee and 5% tax are classroom calculations, not Turo's fee schedule. No payment or real reservation is created.

This revision uses the `turo-explorer-v2` local storage key so the reference demo starts consistently; old v1 data is not deleted. New favorites, theme, profile and trips persist on the current device. Inbox messages last only while this screen is mounted.

## Checks

```sh
npm run typecheck
npm run lint
npm run export:all
```

See `VALIDATION.md` for the actual completed checks. Native bundle success does not replace iPhone and Android device testing.

## Submission

Upload the source, `package-lock.json`, and all three real reference screenshots to GitHub. Exclude `node_modules`, `dist` and `.expo`. Submit the repository URL to Brightspace. Keep genuine development commits grouped by complete changes; do not fabricate historical commits. Review and understand your implementation, and follow your instructor's AI-use rules.

## Documentation and sources

- https://docs.expo.dev/versions/v57.0.0/
- https://docs.expo.dev/router/installation/
- https://docs.expo.dev/router/advanced/tabs/
- https://docs.expo.dev/router/basics/navigation/
- Turo reference application: https://turo.com/
- See `ASSET_CREDITS.md` for images and icons.
