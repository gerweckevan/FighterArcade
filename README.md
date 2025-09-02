# Solana Fighter v23 — Global neon background + StatusBar

- App display name changed to **Solana Fighter** (`app.json > expo.name`).
- Global **neon gradient** background via `NeonBackground` component.
- **StatusBar** themed (light, translucent) across the app.
- All screens now wrapped in `NeonBackground` for a consistent look.

## Run
```bash
cd mobile
npm i
npm run ios   # or: npm run android
```
> Accent color is still controlled by `expo.extra.ACCENT_HEX`.
