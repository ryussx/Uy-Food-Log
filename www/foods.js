/* Built-in food list.
   Each line: Name | cal | protein g | search words | unit | source
   Values are per gram unless a unit is given, then per one unit.
   Lines starting with * are shown first until the app learns what you eat.
   The last field says where the calories come from:
     U  USDA SR Legacy, the same food     S  USDA, a similar food
     L  product label                     G  past food logs
     E  general estimate
   A following "p" means the protein has that source too; otherwise it is an estimate. */
(function (root) {
const RAW = `
# Rice & grains
*Brown rice|1.12|0.023|kanin||Up
*White rice|1.3|0.027|kanin||Up
Garlic rice (sinangag)|1.4|0.028|kanin fried rice||G
Java rice|1.5|0.028|kanin sisilog||G
Fried rice|1.65|0.04|yang chow chao fan kanin||G
Biryani rice|1.9|0.035|basmati kanin||G
Arroz caldo / lugaw|0.6|0.035|congee porridge||G
Champorado|1.5|0.03|chocolate porridge||G
Misua|1.3|0.035|noodles||G
Inato rice|1.6|0.03|mang inasal kanin||G
# Bread & noodles
Pandesal|2.8|0.09|bread tinapay||G
White bread|2.66|0.088|loaf tinapay slice||Up
Baguette|2.7|0.09|bread tinapay||G
Burger bun|2.7|0.09|bread hamburger||G
Cheese bread|3.5|0.09|tinapay||G
Pan de coco|3.5|0.07|bread tinapay coconut||G
Pancit bihon|1.5|0.045|noodles||G
Pancit canton (cooked dish)|1.71|0.055|noodles||G
Palabok|1.5|0.05|pancit pansit noodles||G
Pasta, plain|1.58|0.058|spaghetti macaroni noodles||Up
Spaghetti, Filipino style|1.6|0.05|pasta sweet hotdog||G
Carbonara|1.8|0.06|pasta creamy||G
Beef lasagna|1.66|0.085|pasta greenwich||G
Glass noodles (sotanghon)|1.7|0.004|noodles vermicelli||G
Japchae|1.4|0.03|korean noodles||G
Pancake|2.3|0.06|hotcake||G
Instant noodles, dry pack|4.6|0.09|ramen lucky me nissin jiamppong||E
Pesto pasta|2.2|0.06|spaghetti||G
Mushroom quesadilla|3.2|0.11|cheese tortilla||G
Marby white bread|3.62|0.09|loaf tasty tinapay||L
# Chicken
*Chicken breast, tinola|1.84|0.274|manok boiled nilaga||Up
*Chicken wing, tinola|2.49|0.228|manok boiled nilaga||Up
Chicken thigh, tinola|2.32|0.233|manok boiled nilaga||Up
Chicken drumstick, tinola|2.04|0.253|manok boiled nilaga leg||Up
*Chicken breast, adobo|2.2|0.28|manok||G
*Chicken wing, adobo|2.4|0.24|manok||G
Chicken thigh, adobo|2.4|0.23|manok||G
Chicken drumstick, adobo|2.3|0.24|manok leg||G
Chicken breast, curry|2.1|0.27|manok||G
Chicken wing, curry|2.4|0.24|manok||G
Chicken thigh, curry|2.4|0.23|manok||G
Chicken drumstick, curry|2.3|0.24|manok leg||G
Chicken breast, afritada|2.3|0.27|manok caldereta menudo||G
Chicken wing, afritada|2.4|0.24|manok caldereta menudo||G
Chicken thigh, afritada|2.5|0.23|manok caldereta menudo||G
*Chicken breast, turbo broiled|1.97|0.298|manok roast oven air fried||Up
Chicken breast, turbo broiled, no skin|1.65|0.31|manok roast oven skinless||Up
*Chicken wing, turbo broiled|2.54|0.238|manok roast oven air fried||Up
Chicken thigh, turbo broiled|2.32|0.233|manok roast oven air fried||Up
*Chicken breast, lechon manok, no skin|1.65|0.31|amigoz andoks baliwag chooks litson roast skinless||Up
Chicken breast, lechon manok, with skin|1.97|0.298|amigoz andoks baliwag chooks litson roast||Up
Chicken wing, lechon manok|2.54|0.238|amigoz andoks baliwag chooks litson roast||Up
Chicken drumstick, lechon manok|1.91|0.234|amigoz andoks baliwag chooks litson roast leg||Up
Chicken skin, roasted|4.54|0.204|amigoz lechon manok balat||Up
Chicken skin, fried|6.6|0.14|balat||G
Chicken inasal, pecho|2.2|0.27|mang inasal chix breast grilled manok||G
Chicken inasal, paa|2.5|0.24|mang inasal chix leg thigh grilled manok||G
Fried chicken breast|2.5|0.27|manok prito||G
Fried chicken breast, breaded|2.6|0.24|manok prito||G
Fried chicken wing|2.8|0.25|manok prito||G
Fried chicken wing, breaded|2.9|0.22|manok prito||G
Fried chicken thigh, breaded|2.8|0.21|manok prito||G
Fried chicken drumstick, breaded|2.7|0.22|manok prito leg||G
Jollibee Chickenjoy|2.85|0.22|fried chicken manok||G
Chicken nuggets|2.63|0.15|mcnuggets jollibee mcdonalds||G
KFC Hot Shots|2.63|0.16|fun shots chicken bites||G
KFC fried chicken|3|0.21|original recipe manok||G
Fun Shots|15|0.9|kfc hot shots chicken bites|pc|G
Chicken teriyaki|2.1|0.21|manok||G
Chicken kebab|2|0.24|dokibab chelo manok||G
Korean fried chicken|2.9|0.19|sauce manok||G
Chicken ball|2.4|0.13|||G
Chicken neck, turbo broiled|2.5|0.22|manok roast leeg||G
Chicken meatballs|1.75|0.13|bola bola||G
Chicken tenders, breaded|2.5|0.19|fillet strips fried manok||G
# Pork & beef
*Pork meat, cooked|2.8|0.27|baboy nilaga sinigang lean||G
*Pork giniling (ground pork)|2.97|0.257|baboy||Up
Pork steak|2.8|0.25|baboy bistek||G
Pork chop, breaded|3.3|0.23|baboy fried||G
Pork chop, fried|3|0.25|baboy||G
Pork adobo|2.8|0.24|baboy||E
Pork tapa|2.2|0.24|baboy||G
Pork tocino|2.57|0.18|baboy fried||G
Liempo, grilled|3|0.21|inihaw pork belly baboy barbecue||G
Pork barbecue|3.26|0.2|bbq stick inihaw baboy||G
Pork katsu|2.45|0.18|baboy tonkatsu||G
Bicol express|3|0.12|pork baboy coconut||G
Bagnet|5.9|0.17|lechon kawali crispy pork belly baboy||G
Lechon paksiw|3.1|0.19|pork baboy||G
Pork fat|4.69|0.08|taba baboy||G
Collagen / skin / tendon|3.8|0.15|litid balat pork beef||G
*Pork liver steak|1.8|0.24|atay baboy||G
Sisig|2.5|0.17|pork baboy||G
Sisig with egg|2.2|0.16|pork baboy sizzling||G
Dinakdakan|3.3|0.17|pork baboy||G
Pork giniling with potatoes & carrots|1.8|0.11|menudo baboy||G
Beef, boiled|2.4|0.28|nilagang baka bulalo||G
Beef, caldereta|2.8|0.26|baka kaldereta||G
Beef, pares|2.5|0.27|baka||G
Beef, kare-kare|2.94|0.24|baka||G
Beef tapa|1.7|0.24|baka||G
Beef patty|2.5|0.22|burger baka||G
Beef bulgogi|2.1|0.18|korean baka||G
Beef with broccoli|1.3|0.12|baka||G
Beef kebab|2.51|0.2|chelo baka||G
Shawarma wrap|1.9|0.1|beef shack||G
Lamb, cooked|2.43|0.284|shank||Up
Pork with broccoli|2|0.17|baboy||G
Bone marrow, boiled|8|0.07|bulalo utak buto||G
Beef stroganoff|1.8|0.11|mushroom baka||G
Burger patty, CDO Ulam|2.8|0.13|beef fried||G
# Fish & seafood
*Bangus, air fried, meat|1.9|0.263|boneless milkfish isda daing||Up
*Bangus, air fried, belly|2.2|0.2|boneless milkfish isda daing||G
Bangus, fried, meat|2.52|0.25|boneless milkfish isda daing||G
Bangus, fried, belly|2.93|0.2|boneless milkfish isda daing||G
Bangus, sinigang|1.8|0.23|milkfish isda boiled||G
Bangus sisig|2.3|0.17|milkfish isda||G
*Tilapia, air fried|1.28|0.262|isda||Up
Tilapia, fried|2.64|0.25|isda||G
Galunggong, air fried|2.01|0.257|isda||S
Galunggong, fried|2.5|0.25|isda||G
Galunggong, paksiw|1.7|0.24|pinaksiw isda||G
Tawilis, air fried|1.7|0.24|isda||G
Tawilis, fried|2.5|0.24|isda||G
Matambaka, air fried|2.01|0.257|isda||S
Hasa-hasa, air fried|2.01|0.257|isda mackerel||S
Dalagang bukid, air fried|1.8|0.25|isda||G
Hiwas, fried|2.35|0.25|isda||G
Tanigue|2.3|0.25|isda sarciado||G
Deep-fried fish|3.5|0.22|isda generic breaded||G
Tuyo / dried fish|1.75|0.35|daing danggit tamban isda||G
Salmon, grilled|2.06|0.221|isda||Up
Fish fillet, breaded|2.6|0.15|cream dory isda||G
*Century Tuna, chunks in water|0.643|0.143|canned isda||Lp
Century Tuna, flakes in oil|1.785|0.18|canned isda||G
Century Tuna, hot & spicy|1.964|0.16|canned isda||L
Century Tuna, calamansi|1.429|0.17|canned isda||L
San Marino corned tuna|1.661|0.16|canned isda||L
Sardines in tomato sauce|0.9|0.11|canned mega ligo isda||G
Shrimp|0.99|0.24|hipon||Up
Squid, adobo|1.27|0.17|pusit||G
Calamares, breaded|2.8|0.14|squid pusit||G
Mussels (tahong)|1.72|0.238|||Up
Bangus tinapa, fried|2.5|0.24|smoked boneless milkfish isda||G
Bangus sisig, grilled|1.5|0.17|milkfish isda||G
Tuna, fresh, grilled|1.3|0.291|tambakol tulingan isda yellowfin||Up
Tambakol, fried|2.5|0.26|tuna tulingan isda sarciado||G
Tamban, fried|2.5|0.24|sardine isda||G
Dried shrimp (hibi)|3.6|0.7|hipon||G
Alamang, sauteed|1.2|0.13|bagoong shrimp paste||G
Dilis (dried anchovies)|3|0.6|isda||E
# Eggs & dairy
*Hard-boiled egg|1.55|0.126|itlog||Up
Fried egg|1.75|0.13|itlog sunny side||G
Scrambled egg|2|0.13|itlog omelette||G
Egg white, boiled|0.52|0.109|itlog||Up
Salted egg|1.85|0.128|itlog na maalat||Up
Tortang talong|1.34|0.06|eggplant omelette||G
Cheese slice|3.267|0.18|keso||L
Plain yogurt|0.61|0.035|||Up
Frozen yogurt|1|0.035|yowell||G
Leche flan|3|0.06|custard||G
*Bear Brand milk|153|7.9|powdered|serving|G
Nestlé fresh milk|160|8|glass|serving|G
Nestlé low fat milk|123|8|glass|serving|G
Cowhead slim milk|88|8|skim|serving|G
Chuckie|123|3|chocolate milk|pack|G
*Yakult|45|1|blue light probiotic|bottle|G
Quail egg|1.58|0.131|pugo itlog||Up
Evaporated milk|1.34|0.068|alaska gatas||Up
Alaska powdered milk|147|7|gatas|serving|G
Banana heart omelette|42|2|puso ng saging torta|pc|G
Pascual yogurt|90|3|mango pascal|serving|G
Bear Brand chocolate drink|120|3|milk choco|serving|L
# Processed & street food
Hotdog|2.9|0.103|fried||Up
Luncheon meat, fried|3.2|0.13|spam maling||G
Ham, fried|2.39|0.17|star cdo sweet||G
Bacon, fried|4.68|0.339|||Up
Corned beef|2.5|0.17|purefoods canned||G
Lumpiang shanghai|2.5|0.11|spring roll||G
Pork siomai|2|0.11|dumpling hen lin||G
Beef siomai|2.6|0.12|dumpling||G
Crab siomai|2|0.1|dumpling hen lin||G
Siopao|2.5|0.09|pork pao bun||G
Fish ball|1.5|0.09|street food squid ball||G
Fish ball, fried|2.4|0.08|street food squid ball||G
Kikiam|2.3|0.09|street food||G
Fish cake / crabstick|1.42|0.1|shabu shabu||G
Kwek-kwek|2.4|0.09|street food quail egg||G
Tofu, boiled|1.3|0.12|tokwa||G
Tofu, fried|2.7|0.188|tokwa||Up
Fish tofu|1.14|0.09|shabu shabu||G
Fried cheesedog|2.22|0.11|hotdog||G
Sharksfin siomai|2.53|0.1|dumpling||G
Shabu-shabu mix|2.1|0.11|fish ball crabstick kikiam processed||G
# Vegetables
*Mixed vegetables, boiled|0.2|0.012|gulay||G
*Pinakbet|1|0.025|gulay||G
Pinakbet vegetables, no oil|0.35|0.015|gulay||G
Chopsuey|0.77|0.035|gulay||G
Laing|1.2|0.03|taro leaves gabi||G
Munggo|1|0.065|mongo monggo mung beans||G
Ginisang ampalaya with ground pork|0.93|0.055|giniling gulay||G
Ginisang ampalaya with egg|1.43|0.06|itlog gulay||G
Ginisang upo with ground pork|1.08|0.055|giniling gulay||G
Ginisang sitaw with ground pork|0.8|0.055|giniling gulay string beans||G
Ginisang repolyo with ground pork|0.63|0.045|giniling gulay cabbage||G
Ginisang sayote with ground pork|0.93|0.05|giniling gulay||G
Ginisang spinach with ground pork|0.9|0.06|giniling gulay||G
Adobong kangkong with ground pork|0.92|0.055|giniling gulay||G
Talbos ng kamote with ground pork|1.05|0.055|giniling gulay||G
Ginataang kalabasa with sitaw|1.03|0.035|squash gulay coconut||G
*Sayote|0.24|0.006|chayote gulay||Up
Papaya, green, cooked|0.43|0.005|tinola gulay||Up
*Potato, cooked|0.87|0.019|patatas boiled adobo curry afritada||Up
Potato, turbo broiled|0.93|0.02|patatas roast baked||Up
Carrot, cooked|0.35|0.008|gulay||Up
Kalabasa (squash)|0.37|0.009|gulay pumpkin||Up
Okra, boiled|0.22|0.019|gulay||Up
Talong (eggplant), boiled|0.35|0.008|gulay||Up
Ampalaya|0.19|0.008|bitter gourd gulay||Up
Kangkong|0.3|0.024|gulay sinigang||G
Pechay|0.12|0.016|bok choy gulay||Up
Cabbage, boiled|0.23|0.013|repolyo gulay||Up
Talbos ng kamote|0.35|0.022|sweet potato leaves gulay||Up
Broccoli|0.35|0.024|gulay||Up
*Lettuce|0.15|0.014|gulay salad||Up
*Cucumber|0.15|0.007|pipino gulay salad||Up
Tomato|0.18|0.009|kamatis gulay salad||Up
Onion|0.4|0.011|sibuyas gulay||Up
Tomato & onion|0.22|0.01|kamatis sibuyas salad||G
Radish salad|0.51|0.008|labanos gulay||G
Singkamas|0.38|0.007|jicama gulay||Up
Corn|0.96|0.034|mais||Up
Caesar salad|1.36|0.05|gulay||G
French fries|3.12|0.034|mcdonalds jollibee kfc potato||Up
Mashed potatoes|0.9|0.02|||G
Utan Bisaya vegetables|0.355|0.02|law-uy gulay||G
Saluyot, boiled|0.37|0.037|jute gulay||Up
Baguio beans / sitaw, boiled|0.35|0.019|green string beans gulay||Up
Labanos (radish), boiled|0.17|0.007|gulay||Up
Patola, boiled|0.56|0.007|gourd gulay||Up
Upo, boiled|0.15|0.006|gourd gulay||Up
Mushrooms, cooked|0.28|0.022|kabute||Up
Kamote, boiled|0.76|0.014|sweet potato||Up
Dinengdeng vegetables|0.35|0.02|diningding gulay||G
Saluyot with ground pork|1.12|0.07|giniling gulay||G
Ensaladang talong|0.637|0.01|eggplant salad gulay||G
Ginataang sigarilyas & kalabasa|1.1|0.03|winged beans squash gulay||G
Potato wedges|3.5|0.035|fries||G
Japanese curry sauce & vegetables|1.4|0.025|gulay||G
# Fruit
*Papaya, ripe|0.43|0.005|prutas||Up
*Banana, lakatan|0.89|0.011|saging prutas||Up
Banana, latundan|0.89|0.011|saging prutas||Up
*Saba banana, pan fried, no oil|1.3|0.012|saging prutas||G
Saba banana, boiled|1.05|0.011|saging prutas||G
Saba banana, fried in oil|1.54|0.012|saging prutas||G
*Mango, ripe|0.6|0.008|mangga prutas||Up
*Apple|0.52|0.003|mansanas prutas||Up
Watermelon|0.3|0.006|pakwan prutas||Up
Pineapple|0.5|0.005|pinya prutas||Up
Pomelo (suha)|0.38|0.008|prutas||Up
Orange|0.47|0.009|dalandan prutas||Up
Grapes|0.69|0.007|ubas prutas||Up
Lanzones|0.6|0.009|prutas||G
Blueberries|0.57|0.007|prutas||Up
Fruit salad|1.65|0.02|dessert||G
Avocado|1.6|0.02|prutas||Up
Melon|0.34|0.008|cantaloupe prutas||Up
Guava|0.68|0.025|bayabas prutas||Up
Lychee|0.66|0.008|litchi prutas||Up
Rambutan|0.68|0.007|prutas||G
Mango, Indian|0.6|0.008|mangga green prutas||G
# Soups & sauces
*Tinola soup|0.1|0.01|broth sabaw chicken||G
*Nilaga soup|0.1|0.01|broth sabaw baboy baka||G
*Sinigang soup|0.1|0.008|broth sabaw||G
Shabu-shabu soup|0.1|0.006|broth sabaw||G
Paksiw soup|0.15|0.01|pinaksiw broth sabaw||G
Clear soup|0.1|0.008|broth sabaw||G
*Adobo sauce|1|0.02|sabaw||G
Curry sauce|1|0.02|sabaw||G
Afritada / caldereta sauce|1|0.02|sabaw tomato||G
Pork steak sauce|1|0.02|sabaw liver||G
Gravy|0.7|0.015|sauce||G
Samyang sauce|2.8|0.03|buldak spicy||L
Garlic yogurt sauce|4|0.02|kebab||G
Cream of mushroom soup, prepared|0.32|0.008|ufc knorr||G
Knorr cream soup, prepared with egg|0.25|0.013|mushroom crab corn||G
Crab & corn soup|100|2.5|ufc knorr pack|serving|G
Knorr seasoning|1|0.01|liquid||G
Patis (fish sauce)|0.35|0.051|||Up
Cooking oil|8.84|0|mantika olive||Up
Butter|7.17|0.009|||Up
Mayonnaise|6.8|0.01|||Up
Ketchup|1.01|0.01|catsup||Up
Sugar|3.87|0|asukal||Up
Knorr cream soup, dry mix|3.357|0.07|mushroom crab corn powder||L
Adobo sauce, no oil|0.45|0.015|pininyahan sabaw oil free||G
Yogurt dip, spicy|3.2|0.03|sauce||G
Brown pepper sauce|2|0.02|gravy||G
Syrup|2.77|0|arnibal||G
# Nuts & chocolate
*Almonds, roasted|5.98|0.21|snr belles pantry nuts sunkist||Up
*Mr. Squirrel almonds|6.1|0.21|nuts||L
*Boiled peanuts|3.18|0.135|mani nuts||Up
Cashews|5.74|0.153|kasoy nuts||Up
Mixed nuts|5.94|0.173|sunsnack||Up
Peanuts, roasted|5.87|0.244|mani nuts||Up
*Coco dark chocolate almonds|4.982|0.09|coated nuts||L
Coco dark chocolate macadamia|4.985|0.06|coated nuts||G
*Beryl's dark chocolate almonds|5.7|0.1|coated nuts||L
*SNR dark chocolate almonds|14.2|0.25|coated nuts s&r|pc|G
SNR milk chocolate almonds|15.7|0.28|coated nuts s&r|pc|G
Dark chocolate|5.46|0.049|||Up
Milk chocolate|5.35|0.076|||Up
Flat Tops|26.667|0.35|ricoa chocolate|pc|L
Toblerone, dark|40|0.4|black chocolate|pc|L
Pepero, almond|5.31|0.09|lotte||G
Almonds, blanched|5.9|0.214|belles pantry sliced nuts||Up
Almonds, raw|5.79|0.211|nuts unroasted||Up
Sunkist almonds|6.333|0.2|nuts premium roasted||L
Tita Nina almonds|5.93|0.2|nuts||L
Meiji almond chocolate|25|0.5|coated nuts|pc|G
Gold coin chocolate|12.75|0.1|sinta|pc|G
Almond cacao|33|0.7|chocolate nuts|pc|G
Goya chocolate almonds|5.545|0.1|coated nuts||L
Patchi chocolate|5.6|0.07|||G
Peanut butter|6.2|0.22|meadows||L
# Snacks & desserts
*Popcorn, plain|3.87|0.129|air popped||Up
Popcorn, cheese or barbecue|5.5|0.09|flavored||G
*SkyFlakes Fit|116|2.5|crackers biscuit|pack|G
SkyFlakes|123|2.5|crackers biscuit original|pack|G
Chicharon|5.64|0.55|pork rinds||G
Pringles / potato chips|5.32|0.064|mr potato||Up
Mango graham|3.3|0.035|dessert bar cake||G
Cookies & cream graham|3.2|0.035|dessert bar cake||G
Chocolate cake|3.6|0.045|red ribbon||G
Mocha cake|3.02|0.045|red ribbon||G
Yema caramel cake|2.66|0.045|red ribbon||G
Banana cake|3.21|0.04|bread||G
Sans rival|6|0.08|almond choco nut||G
Brownie|3.46|0.045|||G
Cookie|5|0.055|||G
Chocolate crinkle|4|0.05|cookie||G
Donut / munchkin|4.7|0.05|dunkin||G
Muffin|3.5|0.055|corn kenny rogers||G
Ice cream|2.14|0.035|avocado big scoop||G
Ice cream sandwich|2.67|0.04|selecta wonder waffle||G
Halo-halo|1|0.02|dessert||G
Buko pandan|1.65|0.02|dessert||G
Maja blanca|1.95|0.025|dessert||G
Puto|2.53|0.05|kakanin cheese||G
Biko|3.3|0.03|kakanin rice cake||G
Kutsinta|40|0.4|kakanin|pc|G
Hopia|3.4|0.07|||G
Turon / maruya|2.48|0.02|banana fritter||G
Tikoy with egg|1.45|0.03|||G
Ginataang bilo-bilo|1.86|0.02|dessert||G
Taho|1.1|0.035|soy arnibal||G
*Chewing gum, xylitol|5|0|lotte|pc|G
Chewing gum, spearmint|2.5|0|wrigley doublemint|pc|G
Jelly Ace, konjac|15|0|jelly|pc|G
Coffee jelly|1.27|0.02|dessert||G
Ube halaya|1.8|0.02|dessert cheese||G
Mini buko pie, ube|3.1|0.04|dessert||G
Ube ice cream|3.5|0.035|selecta||G
Soft serve / sundae|1.3|0.03|ice cream miguelitos||G
Chocolate cupcake|4.2|0.045|cake||G
Choco moist cake|3.2|0.045|chocolate cake||G
Hopia, pork|3.2|0.07|||G
Nougat|4.5|0.06|candy||G
Hard candy|4|0|sweet dart kopiko||G
Marshmallows|3.18|0.018|||Up
Caramel popcorn|5.2|0.04|kettle corn||G
Stick-O|4.333|0.05|wafer stick||L
Rinbee|140|2|cheese snack|pack|L
Shingaling|5.8|0.09|fried wheat snack||G
Magic Chips, cheese|5|0.07|crackers||L
# Fast food
Hawaiian pizza|2.81|0.115|maczela||G
All meat pizza|2.83|0.12|maczela greenwich overload||G
Ham & cheese pizza|2.97|0.12|greenwich||G
Jollibee Yumburger|3|0.125|hamburger||G
Cheeseburger|2.6|0.13|mcdonalds hamburger||E
Burger steak with gravy|2.56|0.13|jollibee||G
# Drinks
*MX3 coffee|45|0.5|kape|sachet|L
Hikari coffee|20|0.5|kape mocha|sachet|L
Luxe Slim drink|20|0.5|matcha latte cafe macchiato|sachet|L
Luxe Slim dark chocolate|23|0.5|drink|sachet|G
Luxe Slim avocado smoothie|35|0.5|drink|sachet|G
Ashitaba coffee|50|0.5|kape|sachet|G
Miracle herbal coffee|86|1|kape|sachet|L
*Milo|97|3|chocolate drink|sachet|L
*Green tea|3|0|ceylon tsaa|cup|G
Herbal tea|4|0|loyd ginger salabat tsaa|cup|G
Black coffee|2|0.3|kape|cup|E
Beetroot powder|15|0.4|drink|serving|G
Gatorade|0.5|0|sports drink||G
Soft drink, regular|0.41|0|coke pepsi soda||G
Iced tea, sweetened|0.27|0|||G
Buko juice|0.18|0.002|coconut water||Up
Beer, light|100|0.9|san miguel|can|G
Whisky|2.08|0|chivas alcohol|ml|G
Coffee creamer|27|0.2|coffee trim|serving|G
# Supplements
*Athlene vegan protein|4.086|0.7|powder shake||L
Whey protein|115|24|prothin powder shake|serving|G
Fish oil|60|0|omega capsule|serving|G
`;
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const out = []; let cat = '';
for (const line of RAW.trim().split('\n')) {
  if (line[0] === '#') { cat = line.slice(1).trim(); continue; }
  const top = line[0] === '*';
  const [name, k, p, words, unit, src] = (top ? line.slice(1) : line).split('|');
  out.push({ id: slug(name), name, k: +k, p: +p, words: words || '', unit: unit || 'g', cat, top, src: src[0], est: src[1] !== 'p' });
}
// Shown first, in this order, until the app has learned what gets logged most.
const FIRST = 'brown-rice hard-boiled-egg mx3-coffee white-rice papaya-ripe popcorn-plain chicken-breast-tinola chicken-breast-adobo chicken-breast-turbo-broiled chicken-breast-lechon-manok-no-skin bangus-air-fried-meat pork-meat-cooked yakult milo banana-lakatan apple lettuce tinola-soup adobo-sauce potato-cooked coco-dark-chocolate-almonds mr-squirrel-almonds'.split(' ');
for (const f of out) { const i = FIRST.indexOf(f.id); f.rank = i >= 0 ? 4 + (FIRST.length - i) / 10 : f.top ? 3 : 0; }
root.FOODS = out;
if (typeof module !== 'undefined') module.exports = out;
})(typeof window !== 'undefined' ? window : globalThis);
