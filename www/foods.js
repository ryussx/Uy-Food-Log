/* Built-in food list.
   Each line: Name | cal | protein g | search words | unit
   Values are per gram unless a unit is given, then per one unit.
   Lines starting with * are shown first until the app learns what you eat.
   Protein figures are estimates from typical nutrition data. */
(function (root) {
const RAW = `
# Rice & grains
*Brown rice|1.11|0.026|kanin
*White rice|1.3|0.027|kanin
Garlic rice (sinangag)|1.4|0.028|kanin fried rice
Java rice|1.5|0.028|kanin sisilog
Fried rice|1.65|0.04|yang chow chao fan kanin
Biryani rice|1.9|0.035|basmati kanin
Arroz caldo / lugaw|0.6|0.035|congee porridge
Champorado|1.5|0.03|chocolate porridge
Misua|1.3|0.035|noodles
# Bread & noodles
Pandesal|2.8|0.09|bread tinapay
White bread|2.65|0.085|loaf tinapay slice
Baguette|2.7|0.09|bread tinapay
Burger bun|2.7|0.09|bread hamburger
Cheese bread|3.5|0.09|tinapay
Pan de coco|3.5|0.07|bread tinapay coconut
Pancit bihon|1.5|0.045|noodles
Pancit canton (cooked dish)|1.71|0.055|noodles
Palabok|1.5|0.05|pancit pansit noodles
Pasta, plain|1.58|0.058|spaghetti macaroni noodles
Spaghetti, Filipino style|1.6|0.05|pasta sweet hotdog
Carbonara|1.8|0.06|pasta creamy
Beef lasagna|1.66|0.085|pasta greenwich
Glass noodles (sotanghon)|1.7|0.004|noodles vermicelli
Japchae|1.4|0.03|korean noodles
Pancake|2.3|0.06|hotcake
Instant noodles, dry pack|4.6|0.09|ramen lucky me nissin jiamppong
# Chicken
*Chicken breast, tinola|1.9|0.29|manok boiled nilaga
*Chicken wing, tinola|2.1|0.24|manok boiled nilaga
Chicken thigh, tinola|2.1|0.23|manok boiled nilaga
Chicken drumstick, tinola|2.15|0.24|manok boiled nilaga leg
*Chicken breast, adobo|2.2|0.28|manok
*Chicken wing, adobo|2.4|0.24|manok
Chicken thigh, adobo|2.4|0.23|manok
Chicken drumstick, adobo|2.3|0.24|manok leg
Chicken breast, curry|2.1|0.27|manok
Chicken wing, curry|2.4|0.24|manok
Chicken thigh, curry|2.4|0.23|manok
Chicken drumstick, curry|2.3|0.24|manok leg
Chicken breast, afritada|2.3|0.27|manok caldereta menudo
Chicken wing, afritada|2.4|0.24|manok caldereta menudo
Chicken thigh, afritada|2.5|0.23|manok caldereta menudo
*Chicken breast, turbo broiled|2.1|0.29|manok roast oven air fried
Chicken breast, turbo broiled, no skin|1.85|0.31|manok roast oven skinless
*Chicken wing, turbo broiled|2.3|0.25|manok roast oven air fried
Chicken thigh, turbo broiled|2.21|0.24|manok roast oven air fried
*Chicken breast, lechon manok, no skin|1.9|0.3|amigoz andoks baliwag chooks litson roast skinless
Chicken breast, lechon manok, with skin|2.1|0.28|amigoz andoks baliwag chooks litson roast
Chicken wing, lechon manok|2.3|0.25|amigoz andoks baliwag chooks litson roast
Chicken drumstick, lechon manok|2.3|0.25|amigoz andoks baliwag chooks litson roast leg
Chicken skin, roasted|2.8|0.18|amigoz lechon manok balat
Chicken skin, fried|6.6|0.14|balat
Chicken inasal, pecho|2.2|0.27|mang inasal chix breast grilled manok
Chicken inasal, paa|2.5|0.24|mang inasal chix leg thigh grilled manok
Fried chicken breast|2.5|0.27|manok prito
Fried chicken breast, breaded|2.6|0.24|manok prito
Fried chicken wing|2.8|0.25|manok prito
Fried chicken wing, breaded|2.9|0.22|manok prito
Fried chicken thigh, breaded|2.8|0.21|manok prito
Fried chicken drumstick, breaded|2.7|0.22|manok prito leg
Jollibee Chickenjoy|2.85|0.22|fried chicken manok
Chicken nuggets|2.63|0.15|mcnuggets jollibee mcdonalds
KFC Hot Shots|2.63|0.16|fun shots chicken bites
KFC fried chicken|3|0.21|original recipe manok
Fun Shots|15|0.9|kfc hot shots chicken bites|pc
Chicken teriyaki|2.1|0.21|manok
Chicken kebab|2|0.24|dokibab chelo manok
Korean fried chicken|2.9|0.19|sauce manok
Chicken ball|2.4|0.13|
# Pork & beef
*Pork meat, cooked|2.8|0.27|baboy nilaga sinigang lean
*Pork giniling (ground pork)|2.8|0.24|baboy
Pork steak|2.8|0.25|baboy bistek
Pork chop, breaded|3.3|0.23|baboy fried
Pork chop, fried|3|0.25|baboy
Pork adobo|2.8|0.24|baboy
Pork tapa|2.2|0.24|baboy
Pork tocino|2.57|0.18|baboy fried
Liempo, grilled|3|0.21|inihaw pork belly baboy barbecue
Pork barbecue|3.26|0.2|bbq stick inihaw baboy
Pork katsu|2.45|0.18|baboy tonkatsu
Bicol express|3|0.12|pork baboy coconut
Bagnet|5.9|0.17|lechon kawali crispy pork belly baboy
Lechon paksiw|3.1|0.19|pork baboy
Pork fat|4.69|0.08|taba baboy
Collagen / skin / tendon|3.8|0.15|litid balat pork beef
*Pork liver steak|1.8|0.24|atay baboy
Sisig|2.5|0.17|pork baboy
Sisig with egg|2.2|0.16|pork baboy sizzling
Dinakdakan|3.3|0.17|pork baboy
Pork giniling with potatoes & carrots|1.8|0.11|menudo baboy
Beef, boiled|2.4|0.28|nilagang baka bulalo
Beef, caldereta|2.8|0.26|baka kaldereta
Beef, pares|2.5|0.27|baka
Beef, kare-kare|2.94|0.24|baka
Beef tapa|1.7|0.24|baka
Beef patty|2.5|0.22|burger baka
Beef bulgogi|2.1|0.18|korean baka
Beef with broccoli|1.3|0.12|baka
Beef kebab|2.51|0.2|chelo baka
Shawarma wrap|1.9|0.1|beef shack
Lamb, cooked|2.5|0.25|shank
# Fish & seafood
*Bangus, air fried, meat|1.8|0.24|boneless milkfish isda daing
*Bangus, air fried, belly|2.2|0.2|boneless milkfish isda daing
Bangus, fried, meat|2.52|0.25|boneless milkfish isda daing
Bangus, fried, belly|2.93|0.2|boneless milkfish isda daing
Bangus, sinigang|1.8|0.23|milkfish isda boiled
Bangus sisig|2.3|0.17|milkfish isda
*Tilapia, air fried|1.8|0.25|isda
Tilapia, fried|2.64|0.25|isda
Galunggong, air fried|1.6|0.25|isda
Galunggong, fried|2.5|0.25|isda
Galunggong, paksiw|1.7|0.24|pinaksiw isda
Tawilis, air fried|1.7|0.24|isda
Tawilis, fried|2.5|0.24|isda
Matambaka, air fried|1.8|0.25|isda
Hasa-hasa, air fried|1.75|0.25|isda mackerel
Dalagang bukid, air fried|1.8|0.25|isda
Hiwas, fried|2.35|0.25|isda
Tanigue|2.3|0.25|isda sarciado
Deep-fried fish|3.5|0.22|isda generic breaded
Tuyo / dried fish|1.75|0.35|daing danggit tamban isda
Salmon, grilled|2.06|0.22|isda
Fish fillet, breaded|2.6|0.15|cream dory isda
*Century Tuna, chunks in water|0.643|0.14|canned isda
Century Tuna, flakes in oil|1.785|0.18|canned isda
Century Tuna, hot & spicy|1.965|0.16|canned isda
Century Tuna, calamansi|1.43|0.17|canned isda
San Marino corned tuna|1.66|0.16|canned isda
Sardines in tomato sauce|0.9|0.11|canned mega ligo isda
Shrimp|1|0.21|hipon
Squid, adobo|1.27|0.17|pusit
Calamares, breaded|2.8|0.14|squid pusit
Mussels (tahong)|1.1|0.15|
# Eggs & dairy
*Hard-boiled egg|1.57|0.126|itlog
Fried egg|1.75|0.13|itlog sunny side
Scrambled egg|2|0.13|itlog omelette
Egg white, boiled|0.5|0.11|itlog
Salted egg|1.86|0.13|itlog na maalat
Tortang talong|1.34|0.06|eggplant omelette
Cheese slice|4|0.18|keso
Plain yogurt|1|0.04|
Frozen yogurt|1|0.035|yowell
Leche flan|3|0.06|custard
*Bear Brand milk|153|7.9|powdered|serving
Nestlé fresh milk|160|8|glass|serving
Nestlé low fat milk|123|8|glass|serving
Cowhead slim milk|88|8|skim|serving
Chuckie|123|3|chocolate milk|pack
*Yakult|45|1|blue light probiotic|bottle
# Processed & street food
Hotdog|2.85|0.12|fried
Luncheon meat, fried|3.2|0.13|spam maling
Ham, fried|2.39|0.17|star cdo sweet
Bacon, fried|5.4|0.35|
Corned beef|2.5|0.17|purefoods canned
Lumpiang shanghai|2.5|0.11|spring roll
Pork siomai|2|0.11|dumpling hen lin
Beef siomai|2.6|0.12|dumpling
Crab siomai|2|0.1|dumpling hen lin
Siopao|2.5|0.09|pork pao bun
Fish ball|1.5|0.09|street food squid ball
Fish ball, fried|2.4|0.08|street food squid ball
Kikiam|2.3|0.09|street food
Fish cake / crabstick|1.42|0.1|shabu shabu
Kwek-kwek|2.4|0.09|street food quail egg
Tofu, boiled|1.3|0.12|tokwa
Tofu, fried|2.7|0.17|tokwa
Fish tofu|1.14|0.09|shabu shabu
# Vegetables
*Mixed vegetables, boiled|0.2|0.012|gulay
*Pinakbet|1|0.025|gulay
Pinakbet vegetables, no oil|0.35|0.015|gulay
Chopsuey|0.77|0.035|gulay
Laing|1.2|0.03|taro leaves gabi
Munggo|1|0.065|mongo monggo mung beans
Ginisang ampalaya with ground pork|0.93|0.055|giniling gulay
Ginisang ampalaya with egg|1.43|0.06|itlog gulay
Ginisang upo with ground pork|1.08|0.055|giniling gulay
Ginisang sitaw with ground pork|0.8|0.055|giniling gulay string beans
Ginisang repolyo with ground pork|0.63|0.045|giniling gulay cabbage
Ginisang sayote with ground pork|0.93|0.05|giniling gulay
Ginisang spinach with ground pork|0.9|0.06|giniling gulay
Adobong kangkong with ground pork|0.92|0.055|giniling gulay
Talbos ng kamote with ground pork|1.05|0.055|giniling gulay
Ginataang kalabasa with sitaw|1.03|0.035|squash gulay coconut
*Sayote|0.3|0.008|chayote gulay
Papaya, green, cooked|0.45|0.005|tinola gulay
*Potato, cooked|0.86|0.019|patatas boiled adobo curry afritada
Potato, turbo broiled|1|0.022|patatas roast baked
Carrot, cooked|0.41|0.008|gulay
Kalabasa (squash)|0.6|0.012|gulay pumpkin
Okra, boiled|0.35|0.019|gulay
Talong (eggplant), boiled|0.31|0.008|gulay
Ampalaya|0.22|0.01|bitter gourd gulay
Kangkong|0.3|0.024|gulay sinigang
Pechay|0.12|0.014|bok choy gulay
Cabbage, boiled|0.25|0.012|repolyo gulay
Talbos ng kamote|0.22|0.022|sweet potato leaves gulay
Broccoli|0.34|0.027|gulay
*Lettuce|0.15|0.013|gulay salad
*Cucumber|0.15|0.007|pipino gulay salad
Tomato|0.18|0.009|kamatis gulay salad
Onion|0.4|0.011|sibuyas gulay
Tomato & onion|0.22|0.01|kamatis sibuyas salad
Radish salad|0.51|0.008|labanos gulay
Singkamas|0.32|0.007|jicama gulay
Corn|0.96|0.034|mais
Caesar salad|1.36|0.05|gulay
French fries|3.15|0.035|mcdonalds jollibee kfc potato
Mashed potatoes|0.9|0.02|
# Fruit
*Papaya, ripe|0.45|0.005|prutas
*Banana, lakatan|0.89|0.011|saging prutas
Banana, latundan|0.9|0.011|saging prutas
*Saba banana, pan fried, no oil|1.3|0.012|saging prutas
Saba banana, boiled|1.05|0.011|saging prutas
Saba banana, fried in oil|1.54|0.012|saging prutas
*Mango, ripe|0.68|0.008|mangga prutas
*Apple|0.52|0.003|mansanas prutas
Watermelon|0.3|0.006|pakwan prutas
Pineapple|0.5|0.005|pinya prutas
Pomelo (suha)|0.45|0.008|prutas
Orange|0.47|0.009|dalandan prutas
Grapes|0.7|0.007|ubas prutas
Lanzones|0.6|0.009|prutas
Blueberries|0.8|0.007|prutas
Fruit salad|1.65|0.02|dessert
# Soups & sauces
*Tinola soup|0.1|0.01|broth sabaw chicken
*Nilaga soup|0.1|0.01|broth sabaw baboy baka
*Sinigang soup|0.1|0.008|broth sabaw
Shabu-shabu soup|0.1|0.006|broth sabaw
Paksiw soup|0.15|0.01|pinaksiw broth sabaw
Clear soup|0.1|0.008|broth sabaw
*Adobo sauce|1|0.02|sabaw
Curry sauce|1|0.02|sabaw
Afritada / caldereta sauce|1|0.02|sabaw tomato
Pork steak sauce|1|0.02|sabaw liver
Gravy|0.7|0.015|sauce
Samyang sauce|2.86|0.03|buldak spicy
Garlic yogurt sauce|4|0.02|kebab
Cream of mushroom soup, prepared|0.32|0.008|ufc knorr
Knorr cream soup, prepared with egg|0.25|0.013|mushroom crab corn
Crab & corn soup|100|2.5|ufc knorr pack|serving
Knorr seasoning|1|0.01|liquid
Patis (fish sauce)|1|0.05|
Cooking oil|8.84|0|mantika olive
Butter|7.2|0.009|
Mayonnaise|6.8|0.01|
Ketchup|1.1|0.01|catsup
Sugar|3.87|0|asukal
# Nuts & chocolate
*Almonds, roasted|6|0.21|snr belles pantry nuts sunkist
*Mr. Squirrel almonds|6.1|0.21|nuts
*Boiled peanuts|3.18|0.135|mani nuts
Cashews|5.8|0.18|kasoy nuts
Mixed nuts|6.4|0.19|sunsnack
Peanuts, roasted|5.9|0.25|mani nuts
*Coco dark chocolate almonds|4.982|0.09|coated nuts
Coco dark chocolate macadamia|4.985|0.06|coated nuts
*Beryl's dark chocolate almonds|5.7|0.1|coated nuts
*SNR dark chocolate almonds|14.2|0.25|coated nuts s&r|pc
SNR milk chocolate almonds|15.7|0.28|coated nuts s&r|pc
Dark chocolate|5.5|0.07|
Milk chocolate|5.35|0.075|
Flat Tops|27|0.35|ricoa chocolate|pc
Toblerone, dark|40|0.4|black chocolate|pc
Pepero, almond|5.31|0.09|lotte
# Snacks & desserts
*Popcorn, plain|3.87|0.13|air popped
Popcorn, cheese or barbecue|5.5|0.09|flavored
*SkyFlakes Fit|116|2.5|crackers biscuit|pack
SkyFlakes|123|2.5|crackers biscuit original|pack
Chicharon|5.64|0.55|pork rinds
Pringles / potato chips|5.4|0.055|mr potato
Mango graham|3.3|0.035|dessert bar cake
Cookies & cream graham|3.2|0.035|dessert bar cake
Chocolate cake|3.6|0.045|red ribbon
Mocha cake|3.02|0.045|red ribbon
Yema caramel cake|2.66|0.045|red ribbon
Banana cake|3.21|0.04|bread
Sans rival|6|0.08|almond choco nut
Brownie|3.46|0.045|
Cookie|5|0.055|
Chocolate crinkle|4|0.05|cookie
Donut / munchkin|4.7|0.05|dunkin
Muffin|3.5|0.055|corn kenny rogers
Ice cream|2.14|0.035|avocado big scoop
Ice cream sandwich|2.67|0.04|selecta wonder waffle
Halo-halo|1|0.02|dessert
Buko pandan|1.65|0.02|dessert
Maja blanca|1.95|0.025|dessert
Puto|2.53|0.05|kakanin cheese
Biko|3.3|0.03|kakanin rice cake
Kutsinta|40|0.4|kakanin|pc
Hopia|3.4|0.07|
Turon / maruya|2.48|0.02|banana fritter
Tikoy with egg|1.45|0.03|
Ginataang bilo-bilo|1.86|0.02|dessert
Taho|1.1|0.035|soy arnibal
*Chewing gum, xylitol|5|0|lotte|pc
Chewing gum, spearmint|2.5|0|wrigley doublemint|pc
Jelly Ace, konjac|15|0|jelly|pc
# Fast food
Hawaiian pizza|2.81|0.115|maczela
All meat pizza|2.83|0.12|maczela greenwich overload
Ham & cheese pizza|2.97|0.12|greenwich
Jollibee Yumburger|3|0.125|hamburger
Cheeseburger|2.6|0.13|mcdonalds hamburger
Burger steak with gravy|2.56|0.13|jollibee
# Drinks
*MX3 coffee|45|0.5|kape|sachet
Hikari coffee|20|0.5|kape mocha|sachet
Luxe Slim drink|20|0.5|matcha latte cafe macchiato|sachet
Luxe Slim dark chocolate|23|0.5|drink|sachet
Luxe Slim avocado smoothie|35|0.5|drink|sachet
Ashitaba coffee|50|0.5|kape|sachet
Miracle herbal coffee|86|1|kape|sachet
*Milo|97|3|chocolate drink|sachet
*Green tea|3|0|ceylon tsaa|cup
Herbal tea|4|0|loyd ginger salabat tsaa|cup
Black coffee|2|0.3|kape|cup
Beetroot powder|15|0.4|drink|serving
Gatorade|0.5|0|sports drink
Soft drink, regular|0.41|0|coke pepsi soda
Iced tea, sweetened|0.27|0|
Buko juice|0.24|0.003|coconut water
Beer, light|100|0.9|san miguel|can
Whisky|2.08|0|chivas alcohol
# Supplements
*Athlene vegan protein|4.086|0.7|powder shake
Whey protein|115|24|prothin powder shake|serving
Fish oil|60|0|omega capsule|serving
`;
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const out = []; let cat = '';
for (const line of RAW.trim().split('\n')) {
  if (line[0] === '#') { cat = line.slice(1).trim(); continue; }
  const top = line[0] === '*';
  const [name, k, p, words, unit] = (top ? line.slice(1) : line).split('|');
  out.push({ id: slug(name), name, k: +k, p: +p, words: words || '', unit: unit || 'g', cat, top, est: true });
}
// Shown first, in this order, until the app has learned what gets logged most.
const FIRST = 'brown-rice hard-boiled-egg mx3-coffee white-rice papaya-ripe popcorn-plain chicken-breast-tinola chicken-breast-adobo chicken-breast-turbo-broiled chicken-breast-lechon-manok-no-skin bangus-air-fried-meat pork-meat-cooked yakult milo banana-lakatan apple lettuce tinola-soup adobo-sauce potato-cooked coco-dark-chocolate-almonds mr-squirrel-almonds'.split(' ');
for (const f of out) { const i = FIRST.indexOf(f.id); f.rank = i >= 0 ? 4 + (FIRST.length - i) / 10 : f.top ? 3 : 0; }
root.FOODS = out;
if (typeof module !== 'undefined') module.exports = out;
})(typeof window !== 'undefined' ? window : globalThis);
