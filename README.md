# littlemonsters.app — the website (tracker acc36)

What's here is everything the littlemonsters.app website serves. Started 1 Dec 2026.

- `.well-known/assetlinks.json` — lets Android open `https://littlemonsters.app/join/…` and `/p/…` links straight in the app
  (the app claims those two paths in `app.json` › `android.intentFilters`, `autoVerify: true`).
  - Fingerprint today: the EAS test builds' key (SHA-256 80:65:F4:…:3D:8F, from expo.dev › Credentials, see Project doc claude/google-signin-dec1.md).
  - BEFORE the first Google Play build: add Play's own "App signing key certificate" SHA-256 as a SECOND line in
    `sha256_cert_fingerprints` (keep the EAS one). Tracker acc48.
  - Must stay at exactly this path, served as application/json, with NO redirect.
- `.nojekyll` — empty on purpose: without it GitHub Pages hides folders that start with a dot (like `.well-known`).
- `CNAME` — tells GitHub Pages the site's address is littlemonsters.app.

Later pages (privacy, terms, delete account, home page for Google's sign-in screen) go in this folder too.
