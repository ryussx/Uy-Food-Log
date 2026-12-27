# UY Food Log

An offline Android app for logging calories and protein by weight.

**Download:** https://github.com/ryussx/uy-food-log/releases/download/latest/UY-Food-Log.apk

Every push to `main` builds a new APK and replaces the file at that link. Install it over the old version; the log stays.

## Where things are

- `www/foods.js`: the built-in food list, one line per food with its source (USDA SR Legacy, product label, past logs or estimate).
- `www/core.js`: day reset, leftovers, carryover, targets and search.
- `www/app.js`, `www/app.css`: the screens.
- `test/core.test.js`: run with `npm test`.

Logs are kept on the phone only. Use Settings, Export backup to keep a copy.

APKs are signed with `android/app/uy-apps.keystore`, the key shared by the UY apps, so updates install in place.
