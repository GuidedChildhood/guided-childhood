---
name: releasing-the-app
description: Release or update the Guided Childhood app on Google Play or the Microsoft Store. Use when Justin says build the Android app, upload a new version, update the store listing, add testers, change the app icon, or asks why the app shows a browser bar. Runs the checks, builds the package, and gives Justin the exact steps only he can do.
---

# Releasing the app

The store app opens our live site, so most changes need no release at all. Check that first.

## Does it need a release?

| Change | Needs a new package? |
| --- | --- |
| Anything on the website or inside the app's pages | No. It is live when it deploys |
| App icon, name, colours or start address | Yes |
| Store words or pictures | No package. Use the Play listing workflow |
| Who can test | No. Do it in Play Console |

## Read first

`app-stores/README.md` is the runbook and holds the order. Then only the file you need:
`play-billing.md`, `play-data-safety-and-families.md`, `listing-copy.md`, `microsoft-store.md`.

## Release

```
- [ ] Reason for a package confirmed
- [ ] appVersionCode raised in app-stores/android/twa-manifest.json (appVersion too)
- [ ] Data safety answers still true for what the app does now
- [ ] No way to pay inside the Play app (play-billing.md)
- [ ] npm run android-build finished on Justin's Mac, where the signing key lives
- [ ] Opened on a real phone: sign in, child view, back button, no signal
- [ ] /.well-known/assetlinks.json opens on the live site
- [ ] Justin uploads it to the testing track
- [ ] After Google signs it: npm run play-fingerprint -- <SHA-256>, merge, deploy
```

**Browser bar showing in the app:** the live assetlinks file is missing Google's own signing fingerprint. Upload key and app signing key are different.
**Upload refused:** the version code was used before. Raise it, never reuse it.
**Listing words:** edit `listing-copy.md`, then run the Play listing workflow with send unticked, read the difference, and ask Justin before ticking send.

Store rules move. Read Google's current policy page for families, data safety and testing before telling Justin what is required.

## What only Justin does

Accounts, identity checks, fees, passwords, accepting terms, uploading and pressing release. Give him one step at a time with what he should see.

## Never

- Ask for, print or commit the keystore or its password.
- Use a real family's login for the reviewer. Use a test family.
- Answer a data safety question from memory. Check the code.
- Send a listing or release without his yes.
