# Task 3 — Platform styling (shadow / elevation)

A single card whose shadow is applied per platform via `platformShadow()`:

- **iOS** — `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`
- **Android** — `elevation: 8` (requires an opaque background to cast)
- **Web** — `boxShadow` (keeps the browser preview honest)

The screen prints `Running on <Platform.OS>` and lists which branch is active.
The card background is opaque so elevation actually paints on Android.

## Verify on both platforms

```bash
npm install
npm run ios        # iOS simulator
npm run android    # Android emulator
```

Confirm the shadow renders on each (web only shows the `boxShadow` branch).

## Files

- `PlatformCard.tsx` — the card component
- `platformShadow.ts` — the platform branch
- `theme.ts` — design tokens it consumes
