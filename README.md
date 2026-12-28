# UY Food Log

An offline Android app for logging calories and protein by weight, plus body weight and blood pressure.

**Download:** https://github.com/ryussx/uy-food-log/releases/download/latest/UY-Food-Log.apk

Every push to `main` builds a new APK and replaces the file at that link. Install it over the old version; the log stays.

## Where things are

- `www/foods.js`: the main food list, one line per food with its source.
- `www/db-fnri.js`: Philippine Food Composition Tables (DOST-FNRI), from [nedpals/fct-fnri-api](https://github.com/nedpals/fct-fnri-api). Calories are 4 x protein + 9 x fat + 4 x carbohydrate.
- `www/db-usda.js`: USDA National Nutrient Database, SR Legacy, with shortened names.
- `www/measures.js`: pieces, cups and slices for logging without a scale, with where each weight comes from.
- `www/core.js`: day reset, leftovers, carryover, targets and search.
- `www/app.js`, `www/app.css`: the screens.
- `test/core.test.js`: run with `npm test`.

Online search uses [Open Food Facts](https://world.openfoodfacts.org) (Open Database License). Only the search words are sent.

Logs are kept on the phone only. Use Settings, Export backup to keep a copy.

APKs are signed with `android/app/uy-apps.keystore`, the key shared by the UY apps, so updates install in place.
