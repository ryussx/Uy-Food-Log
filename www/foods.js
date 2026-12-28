/* Built-in food list.
   Each line: Name | cal | protein g | search words | unit | source | id, when the name has changed since
   Values are per gram unless a unit is given, then per one unit.
   Lines starting with * are shown first until the app learns what you eat.
   The last field says where the calories come from:
     U  USDA SR Legacy, the same food     S  USDA, a similar food
     L  product label                     G  past food logs
     W  online nutrition listing, not official
     E  general estimate                  P  FNRI Philippine Food Composition Tables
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
*Chicken breast, tinola, with skin|1.84|0.274|manok boiled nilaga||Up|chicken-breast-tinola
*Chicken wing, tinola, with skin|2.49|0.228|manok boiled nilaga||Up|chicken-wing-tinola
Chicken thigh, tinola, with skin|2.32|0.233|manok boiled nilaga||Up|chicken-thigh-tinola
Chicken drumstick, tinola, with skin|2.04|0.253|manok boiled nilaga leg||Up|chicken-drumstick-tinola
*Chicken breast, adobo, with skin|2.2|0.28|manok||G|chicken-breast-adobo
*Chicken wing, adobo, with skin|2.4|0.24|manok||G|chicken-wing-adobo
Chicken thigh, adobo, with skin|2.4|0.23|manok||G|chicken-thigh-adobo
Chicken drumstick, adobo, with skin|2.3|0.24|manok leg||G|chicken-drumstick-adobo
Chicken breast, curry, with skin|2.1|0.27|manok||G|chicken-breast-curry
Chicken wing, curry, with skin|2.4|0.24|manok||G|chicken-wing-curry
Chicken thigh, curry, with skin|2.4|0.23|manok||G|chicken-thigh-curry
Chicken drumstick, curry, with skin|2.3|0.24|manok leg||G|chicken-drumstick-curry
Chicken breast, afritada, with skin|2.3|0.27|manok caldereta menudo||G|chicken-breast-afritada
Chicken wing, afritada, with skin|2.4|0.24|manok caldereta menudo||G|chicken-wing-afritada
Chicken thigh, afritada, with skin|2.5|0.23|manok caldereta menudo||G|chicken-thigh-afritada
*Chicken breast, turbo broiled, with skin|1.97|0.298|manok roast oven air fried||Up|chicken-breast-turbo-broiled
Chicken breast, turbo broiled, no skin|1.65|0.31|manok roast oven skinless||Up
*Chicken wing, turbo broiled, with skin|2.54|0.238|manok roast oven air fried||Up|chicken-wing-turbo-broiled
Chicken thigh, turbo broiled, with skin|2.32|0.233|manok roast oven air fried||Up|chicken-thigh-turbo-broiled
*Chicken breast, lechon manok, no skin|1.65|0.31|amigoz andoks baliwag chooks litson roast skinless||Up
Chicken breast, lechon manok, with skin|1.97|0.298|amigoz andoks baliwag chooks litson roast||Up
Chicken wing, lechon manok, with skin|2.54|0.238|amigoz andoks baliwag chooks litson roast||Up|chicken-wing-lechon-manok
Chicken drumstick, lechon manok, with skin|1.91|0.234|amigoz andoks baliwag chooks litson roast leg||Up|chicken-drumstick-lechon-manok
Chicken skin, roasted|4.54|0.204|amigoz lechon manok balat||Up
Chicken skin, fried|6.6|0.14|balat||G
Chicken inasal, pecho, with skin|2.2|0.27|mang inasal chix breast grilled manok||G|chicken-inasal-pecho
Chicken inasal, paa, with skin|2.5|0.24|mang inasal chix leg thigh grilled manok||G|chicken-inasal-paa
Fried chicken breast, with skin|2.5|0.27|manok prito||G|fried-chicken-breast
Fried chicken breast, breaded, with skin|2.6|0.24|manok prito||G|fried-chicken-breast-breaded
Fried chicken wing, with skin|2.8|0.25|manok prito||G|fried-chicken-wing
Fried chicken wing, breaded, with skin|2.9|0.22|manok prito||G|fried-chicken-wing-breaded
Fried chicken thigh, breaded, with skin|2.8|0.21|manok prito||G|fried-chicken-thigh-breaded
Fried chicken drumstick, breaded, with skin|2.7|0.22|manok prito leg||G|fried-chicken-drumstick-breaded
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
Chicken breast, tinola, no skin|1.51|0.29|manok pecho pitso skinless boiled nilaga sinampalukan||Up
Chicken breast, adobo, no skin|1.87|0.28|manok pecho pitso skinless ||E
Chicken breast, curry, no skin|1.77|0.28|manok pecho pitso skinless ||E
Chicken breast, afritada, no skin|1.97|0.28|manok pecho pitso skinless caldereta menudo||E
Chicken breast, pininyahan, with skin|2.4|0.269|manok pecho pitso pineapple||G
Chicken breast, pininyahan, no skin|2.07|0.28|manok pecho pitso skinless pineapple||E
Chicken breast, grilled, with skin|1.97|0.298|manok pecho pitso inihaw||Sp
Chicken breast, grilled, no skin|1.65|0.31|manok pecho pitso skinless inihaw||Sp
Fried chicken breast, no skin|1.87|0.334|manok pecho pitso skinless prito||Up
Fried chicken breast, breaded, skin and breading removed|1.87|0.334|manok pecho pitso skinless prito||Up
Chicken wing, tinola, no skin|1.81|0.272|manok pakpak skinless boiled nilaga sinampalukan||Up
Chicken wing, adobo, no skin|1.72|0.262|manok pakpak skinless ||E
Chicken wing, curry, no skin|1.72|0.262|manok pakpak skinless ||E
Chicken wing, afritada, no skin|1.72|0.262|manok pakpak skinless caldereta menudo||E
Chicken wing, pininyahan, with skin|2.7|0.223|manok pakpak pineapple||G
Chicken wing, pininyahan, no skin|2.02|0.262|manok pakpak skinless pineapple||E
Chicken wing, turbo broiled, no skin|2.03|0.305|manok pakpak skinless roast oven air fried||Up
Chicken wing, lechon manok, no skin|2.03|0.305|manok pakpak skinless amigoz andoks baliwag chooks litson roast||Up
Chicken wing, grilled, with skin|2.54|0.238|manok pakpak inihaw||Sp
Chicken wing, grilled, no skin|2.03|0.305|manok pakpak skinless inihaw||Sp
Fried chicken wing, no skin|2.11|0.301|manok pakpak skinless prito||Up
Fried chicken wing, breaded, skin and breading removed|2.11|0.301|manok pakpak skinless prito||Up
Chicken thigh, tinola, no skin|1.95|0.25|manok hita skinless boiled nilaga sinampalukan||Up
Chicken thigh, adobo, no skin|2.03|0.24|manok hita skinless ||E
Chicken thigh, curry, no skin|2.03|0.24|manok hita skinless ||E
Chicken thigh, afritada, no skin|2.13|0.24|manok hita skinless caldereta menudo||E
Chicken thigh, pininyahan, with skin|2.5|0.228|manok hita pineapple||E
Chicken thigh, pininyahan, no skin|2.13|0.24|manok hita skinless pineapple||E
Chicken thigh, turbo broiled, no skin|1.79|0.248|manok hita skinless roast oven air fried||Up
Chicken thigh, lechon manok, with skin|2.32|0.233|manok hita amigoz andoks baliwag chooks litson roast||Up
Chicken thigh, lechon manok, no skin|1.79|0.248|manok hita skinless amigoz andoks baliwag chooks litson roast||Up
Chicken thigh, grilled, with skin|2.32|0.233|manok hita inihaw||Sp
Chicken thigh, grilled, no skin|1.79|0.248|manok hita skinless inihaw||Sp
Fried chicken thigh, with skin|2.62|0.268|manok hita prito||Up
Fried chicken thigh, no skin|2.18|0.282|manok hita skinless prito||Up
Fried chicken thigh, breaded, skin and breading removed|2.18|0.282|manok hita skinless prito||Up
Chicken drumstick, tinola, no skin|1.69|0.275|manok leg binti skinless boiled nilaga sinampalukan||Up
Chicken drumstick, adobo, no skin|1.95|0.265|manok leg binti skinless ||E
Chicken drumstick, curry, no skin|1.95|0.265|manok leg binti skinless ||E
Chicken drumstick, afritada, with skin|2.45|0.248|manok leg binti caldereta menudo||E
Chicken drumstick, afritada, no skin|2.1|0.265|manok leg binti skinless caldereta menudo||E
Chicken drumstick, pininyahan, with skin|2.4|0.248|manok leg binti pineapple||E
Chicken drumstick, pininyahan, no skin|2.05|0.265|manok leg binti skinless pineapple||E
Chicken drumstick, turbo broiled, with skin|1.91|0.234|manok leg binti roast oven air fried||Up
Chicken drumstick, turbo broiled, no skin|1.55|0.242|manok leg binti skinless roast oven air fried||Up
Chicken drumstick, lechon manok, no skin|1.55|0.242|manok leg binti skinless amigoz andoks baliwag chooks litson roast||Up
Chicken drumstick, grilled, with skin|1.91|0.234|manok leg binti inihaw||Sp
Chicken drumstick, grilled, no skin|1.55|0.242|manok leg binti skinless inihaw||Sp
Fried chicken drumstick, with skin|2.45|0.27|manok leg binti prito||Up
Fried chicken drumstick, no skin|1.95|0.286|manok leg binti skinless prito||Up
Fried chicken drumstick, breaded, skin and breading removed|1.95|0.286|manok leg binti skinless prito||Up
Chicken leg quarter, tinola, with skin|2.2|0.242|manok thigh drumstick paa boiled nilaga sinampalukan||Up
Chicken leg quarter, tinola, no skin|1.85|0.263|manok thigh drumstick paa skinless boiled nilaga sinampalukan||Up
Chicken leg quarter, adobo, with skin|2.4|0.237|manok thigh drumstick paa ||E
Chicken leg quarter, adobo, no skin|2.05|0.253|manok thigh drumstick paa skinless ||E
Chicken leg quarter, curry, with skin|2.4|0.237|manok thigh drumstick paa ||E
Chicken leg quarter, curry, no skin|2.05|0.253|manok thigh drumstick paa skinless ||E
Chicken leg quarter, afritada, with skin|2.45|0.237|manok thigh drumstick paa caldereta menudo||E
Chicken leg quarter, afritada, no skin|2.1|0.253|manok thigh drumstick paa skinless caldereta menudo||E
Chicken leg quarter, pininyahan, with skin|2.5|0.237|manok thigh drumstick paa pineapple||E
Chicken leg quarter, pininyahan, no skin|2.15|0.253|manok thigh drumstick paa skinless pineapple||E
Chicken leg quarter, turbo broiled, with skin|1.84|0.24|manok thigh drumstick paa roast oven air fried||Up
Chicken leg quarter, turbo broiled, no skin|1.74|0.242|manok thigh drumstick paa skinless roast oven air fried||Up
Chicken leg quarter, lechon manok, with skin|1.84|0.24|manok thigh drumstick paa amigoz andoks baliwag chooks litson roast||Up
Chicken leg quarter, lechon manok, no skin|1.74|0.242|manok thigh drumstick paa skinless amigoz andoks baliwag chooks litson roast||Up
Chicken leg quarter, grilled, with skin|1.84|0.24|manok thigh drumstick paa inihaw||Sp
Chicken leg quarter, grilled, no skin|1.74|0.242|manok thigh drumstick paa skinless inihaw||Sp
Fried chicken leg quarter, with skin|2.54|0.268|manok thigh drumstick paa prito||Up
Fried chicken leg quarter, no skin|2.08|0.284|manok thigh drumstick paa skinless prito||Up
Fried chicken leg quarter, breaded, with skin|2.73|0.218|manok thigh drumstick paa prito||Up
Fried chicken leg quarter, breaded, skin and breading removed|2.08|0.284|manok thigh drumstick paa skinless prito||Up
Chicken inasal, pecho, no skin|1.87|0.29|mang inasal chix breast skinless grilled manok||E
Chicken inasal, paa, no skin|2.1|0.26|mang inasal chix leg thigh skinless grilled manok||E
Chicken inasal, pakpak, with skin|2.6|0.24|mang inasal wing grilled manok||E
Chicken inasal, pakpak, no skin|2.05|0.3|mang inasal wing skinless grilled manok||E
Chicken, mixed cuts, boiled, with skin|2.19|0.247|manok tinola nilaga whole||Up
Chicken, mixed cuts, boiled, no skin|1.77|0.273|manok skinless tinola nilaga whole||Up
Chicken, mixed cuts, roasted, with skin|2.39|0.273|manok lechon manok turbo whole||Up
Chicken, mixed cuts, roasted, no skin|1.9|0.289|manok skinless lechon manok turbo whole||Up
Chicken, mixed cuts, fried, with skin|2.69|0.286|manok prito whole||Up
Chicken, mixed cuts, fried, no skin|2.19|0.306|manok skinless prito whole||Up
Chicken back, boiled, with skin|2.58|0.222|manok likod||Up
Chicken back, boiled, no skin|2.09|0.253|manok likod skinless||Up
Chicken back, roasted, with skin|3|0.26|manok likod||Up
Chicken back, roasted, no skin|2.39|0.282|manok likod skinless||Up
Chicken neck, boiled, with skin|2.47|0.196|manok leeg||Up
Chicken neck, boiled, no skin|1.79|0.246|manok leeg skinless||Up
Chicken neck, fried, with skin|3.32|0.24|manok leeg prito||Up
Chicken liver, boiled|1.67|0.245|manok atay adobo||Up
Chicken liver, fried|1.72|0.258|manok atay prito||Up
Chicken gizzard, boiled|1.54|0.304|manok balunbalunan adobo||Up
Chicken heart, boiled|1.85|0.264|manok puso adobo||Up
Chicken skin, boiled|3.63|0.152|manok balat||Up
Ground chicken, cooked|1.89|0.233|giniling na manok||Up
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
Pork, lean, boiled|1.94|0.268|baboy laman nilaga sinigang||Up
Pork, with fat, boiled|2.35|0.249|baboy kasim may taba nilaga sinigang||Up
Pork ribs, boiled|3.97|0.291|baboy tadyang spareribs nilaga sinigang||Up
Pork pata, boiled|2.38|0.219|baboy hock feet leg nilaga||Up
Pork, lean, grilled|2.1|0.286|baboy laman inihaw||Up
Pork, with fat, grilled|2.42|0.273|baboy inihaw||Up
Pork ribs, roasted|3.61|0.209|baboy tadyang spareribs barbecue||Up
Pork chop, fried, lean only|1.95|0.296|baboy prito porkchop||Up
Pork chop, fried, with fat|2.38|0.276|baboy prito porkchop||Up
Pork liempo, boiled|4.444|0.13|baboy belly nilaga sinigang||Pp
Lechon baboy, liempo, with skin|3.848|0.21|baboy roast pork belly litson||Pp
Lechon baboy, liempo, no skin or fat|2.994|0.24|baboy roast pork belly litson skinless||Pp
Lechon baboy, lean, no skin or fat|1.769|0.312|baboy roast pork back litson skinless||Pp
Lechon baboy, skin|5.586|0.33|baboy balat litson crispy||Pp
Pork adobo, lean|2.2|0.27|baboy laman||E
Pork adobo, liempo|4.2|0.14|baboy belly may taba||E
Pork adobo, ribs|3.7|0.24|baboy tadyang||E
Pork menudo meat, lean|2.1|0.26|baboy afritada caldereta laman||E
Pork menudo meat, with fat|2.6|0.23|baboy afritada caldereta||E
Pork steak, lean|2.2|0.27|baboy bistek laman||E
Pork giniling, lean|2|0.27|baboy ground pork||E
Pork barbecue, lean|2.4|0.25|baboy inihaw stick||E
Pork tapa, fried|2.7|0.25|baboy ||E
Pork sinigang, liempo|4.2|0.14|baboy belly||E
Beef, lean, boiled|2.01|0.337|baka shank nilaga bulalo laman||Up
Beef brisket, lean, boiled|2.18|0.297|baka nilaga punta y pecho||Up
Beef brisket, with fat, boiled|2.91|0.268|baka nilaga punta y pecho||Up
Beef short ribs, lean only|2.95|0.308|baka tadyang nilaga galbi||Up
Beef short ribs, with fat|4.71|0.216|baka tadyang nilaga galbi||Up
Beef tripe, boiled|0.94|0.117|baka goto tuwalya kare-kare||Up
Beef tongue, boiled|2.84|0.193|baka dila lengua||Up
Beef liver, fried|1.75|0.265|baka atay||Up
Ground beef, lean, cooked|2.3|0.284|baka giniling||Up
Ground beef, regular, cooked|2.72|0.27|baka giniling||Up
Beef caldereta, lean|2.2|0.3|baka kaldereta mechado afritada laman||E
Beef kare-kare, lean|2.2|0.29|baka laman||E
Beef kare-kare, oxtail|2.9|0.25|baka buntot||E
Beef pares, lean|2.1|0.29|baka laman||E
Beef adobo|2.5|0.28|baka ||E
Bistek Tagalog, lean|2.1|0.28|baka beef steak laman||E
Bistek Tagalog, with fat|2.6|0.25|baka beef steak||E
Beef tapa, fried|2.5|0.27|baka ||E
Beef tendon, boiled|1.5|0.34|baka litid||E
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
Tilapia, boiled or steamed|1.254|0.213|isda fish  sinigang paksiw pesa pinasingawan sarciado||E
Matambaka, fried in oil|2.006|0.289|isda fish big-eye scad prito||E
Matambaka, boiled or steamed|1.233|0.245|isda fish big-eye scad sinigang paksiw pesa pinasingawan sarciado||E
Hasa-hasa, fried in oil|2.05|0.3|isda fish mackerel prito||E
Hasa-hasa, boiled or steamed|1.271|0.254|isda fish mackerel sinigang paksiw pesa pinasingawan sarciado||E
Alumahan, grilled or air fried|1.55|0.287|isda fish indian mackerel inihaw airfried||E
Alumahan, fried in oil|2.186|0.303|isda fish indian mackerel prito||E
Alumahan, boiled or steamed|1.386|0.256|isda fish indian mackerel sinigang paksiw pesa pinasingawan sarciado||E
Tulingan, grilled or air fried|1.571|0.316|isda fish frigate tuna inihaw airfried||E
Tulingan, fried in oil|2.208|0.333|isda fish frigate tuna prito||E
Tulingan, boiled or steamed|1.405|0.282|isda fish frigate tuna sinigang paksiw pesa pinasingawan sarciado||E
Tambakol, grilled or air fried|1.408|0.311|isda fish yellowfin tuna inihaw airfried||E
Tambakol, boiled or steamed|1.259|0.278|isda fish yellowfin tuna sinigang paksiw pesa pinasingawan sarciado||E
Tanigue, grilled or air fried|1.057|0.232|isda fish spanish mackerel tangigue inihaw airfried||E
Tanigue, fried in oil|1.665|0.244|isda fish spanish mackerel tangigue prito||E
Tanigue, boiled or steamed|0.945|0.207|isda fish spanish mackerel tangigue sinigang paksiw pesa pinasingawan sarciado||E
Lapu-lapu, grilled or air fried|0.832|0.196|isda fish grouper inihaw airfried||E
Lapu-lapu, fried in oil|1.428|0.207|isda fish grouper prito||E
Lapu-lapu, boiled or steamed|0.744|0.175|isda fish grouper sinigang paksiw pesa pinasingawan sarciado||E
Maya-maya, grilled or air fried|0.845|0.205|isda fish red snapper inihaw airfried||E
Maya-maya, fried in oil|1.442|0.217|isda fish red snapper prito||E
Maya-maya, boiled or steamed|0.755|0.184|isda fish red snapper sinigang paksiw pesa pinasingawan sarciado||E
Dalagang bukid, fried in oil|2.332|0.299|isda fish fusilier prito||E
Dalagang bukid, boiled or steamed|1.509|0.253|isda fish fusilier sinigang paksiw pesa pinasingawan sarciado||E
Tawilis, boiled or steamed|1.342|0.227|isda fish sardine sinigang paksiw pesa pinasingawan sarciado||E
Salay-salay, grilled or air fried|1.121|0.233|isda fish crevalle inihaw airfried||E
Salay-salay, fried in oil|1.733|0.246|isda fish crevalle prito||E
Salay-salay, boiled or steamed|1.002|0.208|isda fish crevalle sinigang paksiw pesa pinasingawan sarciado||E
Talakitok, grilled or air fried|1.425|0.264|isda fish trevally cavalla inihaw airfried||E
Talakitok, fried in oil|2.054|0.279|isda fish trevally cavalla prito||E
Talakitok, boiled or steamed|1.274|0.236|isda fish trevally cavalla sinigang paksiw pesa pinasingawan sarciado||E
Pampano, grilled or air fried|1.226|0.247|isda fish pomfret inihaw airfried||E
Pampano, fried in oil|1.844|0.261|isda fish pomfret prito||E
Pampano, boiled or steamed|1.096|0.221|isda fish pomfret sinigang paksiw pesa pinasingawan sarciado||E
Bisugo, grilled or air fried|1.178|0.25|isda fish threadfin bream inihaw airfried||E
Bisugo, fried in oil|1.793|0.264|isda fish threadfin bream prito||E
Bisugo, boiled or steamed|1.053|0.224|isda fish threadfin bream sinigang paksiw pesa pinasingawan sarciado||E
Hito, grilled or air fried|1.055|0.246|isda fish catfish inihaw airfried||E
Hito, fried in oil|1.664|0.26|isda fish catfish prito||E
Hito, boiled or steamed|0.944|0.22|isda fish catfish sinigang paksiw pesa pinasingawan sarciado||E
Dalag, grilled or air fried|1.305|0.279|isda fish mudfish inihaw airfried||E
Dalag, fried in oil|1.928|0.294|isda fish mudfish prito||E
Dalag, boiled or steamed|1.167|0.249|isda fish mudfish sinigang paksiw pesa pinasingawan sarciado||E
Sapsap, grilled or air fried|1.195|0.239|isda fish slipmouth inihaw airfried||E
Sapsap, fried in oil|1.811|0.253|isda fish slipmouth prito||E
Sapsap, boiled or steamed|1.068|0.214|isda fish slipmouth sinigang paksiw pesa pinasingawan sarciado||E
Tamban, grilled or air fried|1.583|0.257|isda fish sardine inihaw airfried||E
Tamban, boiled or steamed|1.415|0.229|isda fish sardine sinigang paksiw pesa pinasingawan sarciado||E
Hiwas, grilled or air fried|1.521|0.321|isda fish moonfish chabita inihaw airfried||E
Hiwas, boiled or steamed|1.36|0.287|isda fish moonfish chabita sinigang paksiw pesa pinasingawan sarciado||E
Espada / balila, grilled or air fried|1.053|0.251|isda fish hairtail inihaw airfried||E
Espada / balila, fried in oil|1.661|0.265|isda fish hairtail prito||E
Espada / balila, boiled or steamed|0.941|0.225|isda fish hairtail sinigang paksiw pesa pinasingawan sarciado||E
Shrimp, breaded and fried|2.42|0.214|hipon tempura camaron||Up
Squid, fried|1.75|0.179|pusit calamares||Up
Crab, boiled|0.83|0.179|alimasag alimango||Up
Clams, boiled|1.48|0.256|halaan tulya||Up
Oysters, steamed|1.02|0.114|talaba||Up
Octopus, boiled|1.64|0.298|pugita||Up
Garlic butter shrimp|1.7|0.2|hipon buttered||E
Shrimp, sinigang|1|0.22|hipon||E
Squid, grilled|1.3|0.22|inihaw na pusit||E
Baked tahong with cheese|1.9|0.15|mussels||E
Salmon, sinigang|1.9|0.21|isda||E
Salmon, fried|2.4|0.22|isda prito||E
Salmon belly, fried|3.6|0.17|isda prito||E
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
*Bear Brand milk|153|5|powdered|serving|Lp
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
Egg yolk, boiled|3.22|0.159|itlog pula||Sp
Poached egg|1.43|0.125|itlog||Up
Fried egg, no oil|1.55|0.13|itlog nonstick||E
Omelette, plain|1.54|0.106|itlog torta||Up
Quail egg, boiled|1.496|0.118|pugo itlog||Pp
Balut|1.716|0.128|duck egg||Pp
Penoy|1.98|0.136|duck egg||Pp
Kesong puti|2.99|0.132|white cheese||Pp
# Filipino dishes
Dinuguan|1.7|0.14|pork blood stew||E
Kare-kare, meat with sauce|1.7|0.12|oxtail peanut||E
Menudo|1.6|0.1|pork||E
Afritada, chicken with sauce|1.4|0.13|manok||E
Afritada, pork with sauce|1.7|0.12|baboy||E
Mechado|1.7|0.14|beef||E
Morcon|2|0.16|beef roll||E
Embotido|2.2|0.13|meatloaf||E
Hamonado, pork|2.3|0.17|baboy pineapple||E
Humba|2.8|0.14|pork belly baboy||E
Pata tim|2.4|0.17|pork hock||E
Paksiw na pata|2.1|0.17|pork hock||E
Crispy pata|3.9|0.23|pork hock fried||E
Lechon kawali|4.6|0.18|pork belly fried||E
Sinigang na baboy, meat and vegetables|1.1|0.08|pork||E
Sinigang na hipon, with vegetables|0.5|0.07|shrimp||E
Sinigang na bangus, with vegetables|0.8|0.09|milkfish||E
Nilagang baka, meat and vegetables|1|0.1|beef||E
Bulalo, meat and soup|0.9|0.09|beef shank||E
Tinola, meat and vegetables|0.9|0.11|chicken manok||E
Tinolang tahong|0.4|0.05|mussels||E
Ginataang manok|1.8|0.16|chicken coconut||E
Ginataang tilapia|1.4|0.15|fish coconut||E
Ginataang hipon|1.3|0.12|shrimp coconut||E
Ginataang kalabasa with shrimp|0.95|0.04|squash coconut hipon||E
Ginataang langka|1.1|0.03|jackfruit coconut||E
Ginataang puso ng saging|1.1|0.03|banana heart coconut||E
Pork binagoongan|2.8|0.16|baboy shrimp paste||E
Igado|1.9|0.17|pork liver||E
Papaitan|0.9|0.1|goat beef innards||E
Kalderetang kambing|1.9|0.17|goat||E
Kilawin, fish|1.1|0.16|kinilaw ceviche||E
Kilawin, pork|1.9|0.17|kinilaw||E
Dinakdakan with mayo|3.4|0.16|pork||E
Bopis|1.7|0.15|pork lungs heart||E
Callos|1.6|0.12|tripe chickpeas||E
Lengua with mushroom sauce|2.1|0.14|ox tongue||E
Beef salpicao|2.4|0.22|garlic||E
Chicken pastel|1.6|0.12|manok||E
Chicken sopas|0.8|0.045|macaroni soup||E
Chicken mami|0.7|0.045|noodle soup||E
Beef mami|0.75|0.05|noodle soup||E
La Paz batchoy|0.85|0.06|noodle soup||E
Lomi|0.85|0.045|noodle soup||E
Pancit molo|0.7|0.045|dumpling soup||E
Pancit malabon|1.7|0.06|noodles||E
Pancit palabok|1.5|0.05|noodles||E
Pancit habhab|1.6|0.05|noodles lucban||E
Pancit lomi guisado|1.5|0.055|noodles||E
Sotanghon guisado|1.3|0.045|glass noodles||E
Miki bihon|1.55|0.05|noodles||E
Odong with sardines|0.9|0.05|noodles||E
Tortang giniling|1.8|0.12|ground meat omelette||E
Tortang dulong|1.9|0.13|anchovy omelette||E
Tortang alimasag|1.6|0.12|crab omelette||E
Rellenong bangus|2|0.17|stuffed milkfish||E
Rellenong talong|1.7|0.08|stuffed eggplant||E
Rellenong manok|2.2|0.18|stuffed chicken||E
Escabeche, fish|1.6|0.15|sweet sour isda||E
Sweet and sour pork|2.3|0.12|baboy||E
Sweet and sour fish|2|0.12|isda||E
Sarciadong isda|1.5|0.16|fish tomato egg||E
Paksiw na bangus|1.5|0.18|milkfish vinegar||E
Daing na bangus|2.6|0.24|milkfish fried marinated||E
Pinangat na isda|1.2|0.15|fish||E
Bulanglang|0.3|0.015|vegetable soup||E
Law-uy|0.25|0.015|vegetable soup utan||E
Inabraw|0.3|0.018|vegetable soup dinengdeng||E
Suam na mais|0.7|0.03|corn soup||E
Ginisang munggo with pork|1.1|0.075|mung beans||E
Ginisang munggo with chicharon|1.2|0.075|mung beans||E
Ginisang monggo with fish|0.9|0.07|mung beans tinapa||E
Adobong sitaw|0.9|0.035|string beans||E
Adobong sitaw with pork|1.3|0.065|string beans||E
Adobong talong|1|0.012|eggplant||E
Adobong pusit|1.3|0.16|squid||E
Adobong atay at balunbalunan|1.7|0.21|chicken liver gizzard||E
Adobo flakes|3.4|0.28|chicken pork||E
Gising-gising|1.4|0.06|winged beans coconut pork||E
Poqui-poqui|1.1|0.04|eggplant egg||E
Lumpiang sariwa|1.3|0.035|fresh spring roll||E
Lumpiang togue|1.9|0.045|fried spring roll bean sprout||E
Lumpiang gulay|1.9|0.04|fried vegetable spring roll||E
Ukoy|2.7|0.06|shrimp fritter okoy||E
Tokwa't baboy|1.9|0.16|tofu pork||E
Longganisa, skinless|3|0.14|sausage pork||E
Longganisa, hamonado|3.2|0.13|sweet sausage pork||E
Longganisa, garlic|3.1|0.15|vigan lucban sausage pork||E
Tapsilog|1.8|0.09|beef garlic rice egg||E
Longsilog|2.1|0.07|sausage garlic rice egg||E
Tocilog|2|0.08|tocino garlic rice egg||E
Bangsilog|1.8|0.1|milkfish garlic rice egg||E
Sinangag with egg|1.6|0.045|garlic fried rice||E
Valenciana|1.7|0.065|sticky rice chicken||E
Bringhe|1.7|0.055|sticky rice coconut||E
Adobo rice|1.7|0.06|fried rice||E
Bagoong rice|1.7|0.04|fried rice shrimp paste||E
Tinapa rice|1.6|0.055|fried rice smoked fish||E
Atchara|0.7|0.006|pickled papaya||E
Ensaladang mangga|0.6|0.01|mango salad bagoong||E
Ensaladang ampalaya|0.35|0.01|bitter gourd salad||E
Kinilaw na puso ng saging|0.9|0.02|banana heart salad||E
Bibingka|2.5|0.05|rice cake||E
Puto bumbong|2.4|0.03|rice cake||E
Suman|2|0.025|sticky rice cake||E
Sapin-sapin|2|0.02|rice cake||E
Palitaw|2.1|0.03|rice cake coconut||E
Kalamay|2.9|0.025|sticky rice cake||E
Pichi-pichi|1.9|0.01|cassava||E
Cassava cake|2.4|0.025|kamoteng kahoy||E
Espasol|3|0.04|rice cake||E
Ensaymada|3.8|0.075|bread||E
Spanish bread|3.6|0.08|bread||E
Buko salad|1.7|0.02|dessert||E
Mais con yelo|0.9|0.015|dessert||E
Banana cue|2|0.012|saging||E
Camote cue|2|0.012|sweet potato||E
Ginataang mais|1.4|0.025|corn coconut||E
Isaw, chicken|1.8|0.2|intestine street food||E
Isaw, pork|2.4|0.18|intestine street food||E
Tokneneng|2.1|0.1|egg street food||E
Calamares, street|2.6|0.12|squid||E
Proben|3.4|0.17|chicken street food||E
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
Ginisang pechay, no meat|0.45|0.015|sauteed gulay bok choy||E
Ginisang repolyo, no meat|0.6|0.015|sauteed gulay cabbage||E
Ginisang sayote, no meat|0.55|0.008|sauteed gulay chayote||E
Ginisang ampalaya, no meat|0.55|0.012|sauteed gulay bitter gourd||E
Ginisang sitaw, no meat|0.75|0.028|sauteed gulay string beans||E
Ginisang kangkong, no meat|0.65|0.028|sauteed gulay ||E
Ginisang upo, no meat|0.5|0.008|sauteed gulay gourd||E
Ginisang kalabasa, no meat|0.75|0.012|sauteed gulay squash||E
Ginisang togue, no meat|0.65|0.035|sauteed gulay mung bean sprouts||E
Ginisang malunggay, no meat|1|0.075|sauteed gulay moringa||E
Ginisang Baguio beans, no meat|0.75|0.02|sauteed gulay green beans||E
Ginisang patola, no meat|0.55|0.01|sauteed gulay gourd||E
Ginisang talbos ng kamote, no meat|0.65|0.025|sauteed gulay sweet potato leaves||E
Ginisang mixed vegetables, no meat|0.7|0.02|sauteed gulay gulay||E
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
Jollibee Chickenjoy, 1 pc|340|22|fried chicken manok|pc|E
Jollibee Chickenjoy, 1 pc with rice|580|28|fried chicken manok meal|serving|W
Jollibee Chickenjoy, 2 pc with rice|870|46|fried chicken manok meal|serving|W
Jollibee Yumburger, 1 pc|320|14|hamburger|pc|W
Jollibee Cheesy Yumburger|410|17|cheeseburger|pc|G
Jollibee Champ|620|29|burger|pc|E
Jollibee Jolly Hotdog|386|13|sandwich|pc|G
Jollibee Jolly Spaghetti|430|13|pasta|serving|W
Jollibee Jolly Spaghetti, by weight|1.6|0.05|pasta||E
Jollibee Burger Steak, 1 pc, no rice|150|9|patty mushroom gravy|pc|G
Jollibee Burger Steak, 1 pc with rice|390|14|mushroom gravy meal|serving|E
Jollibee Burger Steak, 2 pc with rice|620|28|mushroom gravy meal|serving|W
Jollibee Palabok Fiesta|500|16|pancit noodles|serving|W
Jollibee Plain rice|250|5|kanin|serving|E
Jollibee Crispy fries, regular|220|3|potato|serving|E
Jollibee Crispy fries, large|400|5|potato jumbo|serving|E
Jollibee Peach Mango Pie|270|3|dessert|pc|W
Jollibee Chicken sandwich|580|25|burger|pc|W
Jollibee Chicken nuggets, 6 pc|290|15|nuggets|serving|E
Jollibee Chocolate sundae|220|4|ice cream|serving|E
Jollibee Gravy|35|0.5|sauce|serving|E
Jollibee Tapa with garlic rice and egg|600|25|breakfast joy tapsilog|serving|E
Jollibee Longganisa with garlic rice and egg|650|20|breakfast joy longsilog|serving|E
Jollibee Corned beef with garlic rice and egg|590|22|breakfast joy cornsilog|serving|E
McDonald's Chicken McDo, 1 pc|310|19|mcdo fried chicken manok|pc|W
McDonald's Chicken McDo, 1 pc with rice|530|23|mcdo fried chicken manok meal|serving|E
McDonald's Chicken McDo with McSpaghetti|679|34|mcdo fried chicken pasta|serving|W
McDonald's McSpaghetti|370|14|mcdo pasta|serving|E
McDonald's Burger McDo|266|12|mcdo hamburger|pc|G
McDonald's Cheeseburger|300|15|mcdo hamburger|pc|G
McDonald's Double cheeseburger|440|25|mcdo hamburger|pc|E
McDonald's McDouble|390|22|mcdo hamburger|pc|E
McDonald's Big Mac|510|26|mcdo hamburger|pc|W
McDonald's Quarter Pounder with Cheese|560|30|mcdo hamburger|pc|W
McDonald's McChicken|400|14|mcdo burger|pc|E
McDonald's Crispy Chicken Sandwich|470|25|mcdo burger|pc|G
McDonald's Crispy chicken fillet with rice|450|17|mcdo ala king|serving|W
McDonald's McNuggets, 6 pc|312|17|mcdo chicken nuggets|serving|G
McDonald's McNuggets, 10 pc|520|28|mcdo chicken nuggets|serving|E
McDonald's Fries, regular|210|3|mcdo potato small|serving|W
McDonald's Fries, medium|310|4|mcdo potato|serving|W
McDonald's Fries, large|490|6|mcdo potato|serving|W
McDonald's Filet-O-Fish|380|16|mcdo fish burger|pc|E
McDonald's Egg McMuffin|300|18|mcdo breakfast|pc|W
McDonald's Sausage McMuffin with Egg|470|20|mcdo breakfast|pc|E
McDonald's Hotcakes, 2 pc with syrup and butter|480|9|mcdo pancake breakfast|serving|E
McDonald's Hash brown|145|1.5|mcdo potato breakfast|pc|E
McDonald's Apple pie|240|2|mcdo dessert|pc|E
McDonald's Hot fudge sundae|330|7|mcdo ice cream|serving|E
McDonald's McFlurry with Oreo|390|8|mcdo ice cream|serving|E
McDonald's Vanilla cone|160|4|mcdo ice cream sundae|pc|E
KFC Original Recipe, breast|390|39|fried chicken manok|pc|W
KFC Original Recipe, thigh|280|19|fried chicken manok|pc|W
KFC Original Recipe, drumstick|130|12|fried chicken manok leg|pc|W
KFC Original Recipe, wing|130|10|fried chicken manok|pc|W
KFC Original Recipe, rib, by weight|2.7|0.22|fried chicken manok||G
KFC Hot & Crispy, by weight|3|0.2|fried chicken manok||E
KFC 1 pc chicken with rice|540|26|fried chicken manok meal|serving|W
KFC Zinger|480|24|chicken burger|pc|W
KFC Famous Bowl|700|25|rice chicken mashed potato corn|serving|W
KFC Twister|480|18|wrap chicken|pc|E
KFC Twister, by weight|2.65|0.1|wrap chicken||G
KFC Double Down|610|52|chicken|pc|W
KFC Mashed potato with gravy|130|2.5|side|serving|E
KFC Coleslaw|170|1|side salad|serving|E
KFC Macaroni salad|210|4|side|serving|E
KFC Mushroom soup|110|2|side|serving|E
KFC Fries|260|3.5|potato|serving|E
KFC Gravy|51|1|sauce|serving|W
Chowking Chao Fan, plain|500|13|fried rice|serving|W
Chowking Pork Chao Fan|607|18|fried rice|serving|W
Chowking Beef Chao Fan|600|22|fried rice|serving|W
Chowking Chao Fan with siomai|720|26|fried rice|serving|W
Chowking Chinese-style fried chicken, 1 pc|216|17|manok|pc|W
Chowking Chinese-style fried chicken lauriat|850|33|meal manok|serving|W
Chowking Sweet and sour pork|450|20|baboy|serving|W
Chowking Sweet and sour pork lauriat|900|28|meal baboy|serving|E
Chowking Pork siomai, 4 pc|200|10|dumpling|serving|W
Chowking Siopao, asado|386|12|bun pork|pc|W
Chowking Siopao, bola-bola|390|14|bun pork|pc|E
Chowking Beef wonton mami|390|20|noodle soup|serving|W
Chowking Beef mami|400|22|noodle soup|serving|E
Chowking Wonton mami|350|15|noodle soup|serving|E
Chowking Pancit canton|400|12|noodles|serving|E
Chowking Lumpiang shanghai|250|9|spring roll|serving|E
Chowking Chicharap|150|1.5|prawn crackers|serving|E
Chowking Buchi|140|2|sesame ball|pc|E
Chowking Halo-halo, regular|350|5|dessert|serving|E
Mang Inasal Paa, 1 pc|390|34|chicken inasal leg thigh manok|pc|E
Mang Inasal Pecho, 1 pc|390|45|chicken inasal breast manok|pc|G
Mang Inasal Paa with 1 rice|620|38|chicken inasal leg thigh meal|serving|E
Mang Inasal Pecho with 1 rice|620|49|chicken inasal breast meal|serving|E
Mang Inasal Rice, 1 cup|230|5|kanin unli|serving|E
Mang Inasal Pork BBQ, 1 stick|130|9|barbecue baboy|pc|W
Mang Inasal Liempo|350|20|pork belly baboy|serving|W
Mang Inasal Pork sisig|380|20|baboy|serving|W
Mang Inasal Palabok|322|10|pancit noodles|serving|G
Mang Inasal Halo-halo, regular|310|5|dessert|serving|W
Mang Inasal Chicken oil|9|0|manok annatto||G
Mang Inasal Sinigang soup|0.4|0.01|broth sabaw||G
Greenwich Hawaiian pizza, by weight|2.7|0.11|overload||E
Greenwich All-in Overload pizza, by weight|2.6|0.11|supreme||G
Greenwich Pizza, 1 slice|250|11|overload|pc|W
Greenwich Lasagna Supreme|550|25|pasta|serving|W
Greenwich Meaty spaghetti|400|15|pasta|serving|W
Greenwich Carbonara|450|13|pasta alfredo|serving|E
Greenwich Fried chicken, by weight|2.5|0.24|manok||G
Greenwich Potato waves|300|4|fries wedges|serving|E
Greenwich Garlic bread stick|3.4|0.09|bread||G
Peri-Peri quarter chicken, leg and thigh|400|34|charcoal chicken manok|serving|E
Peri-Peri quarter chicken, breast and wing|430|48|charcoal chicken manok|serving|E
Peri-Peri chicken breast, with skin, by weight|2.06|0.28|charcoal chicken manok||G
Peri-Peri chicken breast, no skin, by weight|1.65|0.31|charcoal chicken manok skinless||E
Peri-Peri java rice|250|5|kanin|serving|E
Peri-Peri sauce|2|0.01|garlic||E
Kenny Rogers quarter chicken|420|45|roasters roast manok|serving|W
Kenny Rogers roast chicken, with skin, by weight|2|0.27|roasters manok||G
Kenny Rogers roast chicken, no skin, by weight|1.65|0.3|roasters manok skinless||E
Kenny Rogers corn muffin|163|2.5|roasters bread|pc|W
Kenny Rogers mashed potato with gravy|150|3|roasters side|serving|E
Kenny Rogers mac & cheese|250|9|roasters macaroni side|serving|E
Kenny Rogers creamed corn|200|4|roasters side|serving|W
Kenny Rogers corn & carrots|110|2.5|roasters side|serving|E
Kenny Rogers coleslaw|150|1|roasters side salad|serving|E
Kenny Rogers steamed vegetables|45|2|roasters side|serving|E
Kenny Rogers garlic rice|1.4|0.03|roasters kanin||G
Kenny Rogers grilled fish|1.61|0.19|roasters cream dory||G
Kenny Rogers ribs, by weight|3|0.22|roasters pork baboy||E
Mr. Kebab beef chelo kebab|2.5|0.2|baka||G
Mr. Kebab chicken chelo kebab|2|0.24|manok||G
Mr. Kebab beef chelo kebab, 2 sticks with rice|850|35|baka meal|serving|E
Mr. Kebab chicken chelo kebab, 2 sticks with rice|750|40|manok meal|serving|E
Mr. Kebab garlic yogurt sauce|4|0.02|dip||G
Mr. Kebab hot sauce|1|0.02|chili yogurt||G
Mr. Kebab ox brain|1.5|0.11|utak||E
Mr. Kebab hummus with pita|400|12|chickpea|serving|E
Mr. Kebab keema with rice|650|26|ground beef|serving|E
Shakey's Special pizza, thin crust, 1 slice|195|9|supreme|pc|W
Shakey's Manager's Choice, thin crust, 1 slice|200|9|pizza|pc|E
Shakey's Pepperoni pizza, thin crust, 1 slice|180|8|pizza|pc|E
Shakey's Hawaiian pizza, thin crust, 1 slice|160|7|pizza|pc|E
Shakey's Mojos|216|3|potato|serving|W
Shakey's Chicken, 1 pc|300|22|fried manok|pc|E
Yellow Cab New York's Finest, 1 slice|300|13|pizza|pc|E
Pizza Hut pan pizza, 1 slice|270|11|supreme|pc|E
Domino's hand-tossed pizza, 1 slice|270|11|pepperoni|pc|E
S&R New York pizza, 1 slice|700|34|combo cheese pepperoni|pc|E
S&R fried chicken, 1 pc|400|28|manok|pc|E
Angel's Pizza creamy spinach, 1 slice|230|9|dip|pc|E
Burger King Whopper|660|28|hamburger|pc|E
Burger King Whopper Jr.|310|13|hamburger|pc|E
Burger King 4-Cheese Whopper|790|36|hamburger|pc|E
Burger King Onion rings, medium|320|4|side|serving|E
Wendy's Bacon mushroom melt|580|34|hamburger|pc|E
Wendy's Chili|250|17|beef beans|serving|E
Popeyes chicken, 1 pc|380|25|fried manok|pc|E
Popeyes chicken sandwich|700|28|burger|pc|E
Texas Chicken, 1 pc|330|21|church fried manok|pc|E
Bonchon chicken, wings, 1 pc|100|7|korean fried soy garlic manok|pc|E
Bonchon chicken, drumstick, 1 pc|170|13|korean fried soy garlic manok|pc|E
Bonchon chicken poppers|480|24|korean fried|serving|E
Bonchon beef bulgogi rice bowl|620|25|korean baka|serving|E
Andok's litson manok, with skin|2.3|0.26|lechon roast chicken||E
Andok's litson manok, no skin|1.75|0.29|lechon roast chicken skinless||E
Andok's Dokito burger|430|18|chicken|pc|E
Andok's liempo|3.85|0.21|litson pork belly baboy||E
Baliwag liempo|3.85|0.21|litson pork belly baboy||E
Chooks-to-Go manok, with skin|2.3|0.26|lechon roast chicken||E
Chooks-to-Go manok, no skin|1.75|0.29|lechon roast chicken skinless||E
Max's fried chicken, with skin|2.7|0.26|manok||E
Max's fried chicken, no skin|2|0.3|manok skinless||E
Gerry's crispy pata|3.9|0.23|pork baboy||E
Goldilocks fresh lumpia|250|7|sariwa|pc|E
Goldilocks dinuguan|1.7|0.14|pork blood||E
Goldilocks mamon|230|5|sponge cake|pc|E
Goldilocks ensaymada|300|6|bread|pc|E
Goldilocks polvoron|110|1.7|classic|pc|E
Red Ribbon butter mamon|260|5|sponge cake|pc|E
Red Ribbon ube cake|3.3|0.04|dedication||E
Red Ribbon black forest|3.2|0.045|cake||E
Red Ribbon triple chocolate roll|3.8|0.05|cake||E
Tokyo Tokyo pork tonkatsu with rice|850|30|baboy katsu|serving|E
Tokyo Tokyo chicken karaage with rice|780|30|manok|serving|E
Tokyo Tokyo beef misono with rice|720|28|baka|serving|E
Tokyo Tokyo California maki, 4 pc|180|5|sushi|serving|E
Yoshinoya beef bowl, regular|650|24|gyudon baka|serving|E
Yoshinoya chicken teriyaki bowl|680|30|manok|serving|E
Pepper Lunch beef pepper rice|680|26|baka|serving|E
Pepper Lunch salmon pepper rice|600|28|isda|serving|E
Army Navy classic burger|600|30|hamburger|pc|E
Army Navy steak burrito|750|35|wrap beef|pc|E
Army Navy freedom fries|350|4|potato|serving|E
Zark's burger|650|32|hamburger|pc|E
Minute Burger beef burger|280|11|hamburger|pc|E
Angel's Burger|300|11|hamburger|pc|E
Turks shawarma, solo|320|14|wrap beef pita|pc|E
Turks shawarma rice|600|22|beef|serving|E
Potato Corner fries, regular|250|3|cheese bbq|serving|E
Potato Corner fries, large|370|4|cheese bbq|serving|E
Potato Corner fries, jumbo|540|6|cheese bbq|serving|E
Potato Corner fries, mega|820|9|cheese bbq|serving|E
Ministop / Uncle John's fried chicken, 1 pc|400|28|manok|pc|E
7-Eleven Big Bite hotdog|350|12|sandwich|pc|E
7-Eleven Slurpee, medium|200|0|drink|serving|E
Dunkin' glazed donut|240|4|doughnut|pc|E
Dunkin' Choco Butternut donut|330|4|doughnut|pc|E
Dunkin' Bavarian donut|270|4|doughnut|pc|E
Krispy Kreme original glazed|190|3|donut doughnut|pc|E
J.CO Alcapone donut|280|5|doughnut|pc|E
Mister Donut choco|250|4|doughnut|pc|E
Starbucks caffe latte, tall, whole milk|180|10|coffee kape|serving|E
Starbucks cappuccino, tall|110|7|coffee kape|serving|E
Starbucks caffe americano, tall|10|0.7|coffee kape|serving|E
Starbucks caramel macchiato, tall|190|8|coffee kape|serving|E
Starbucks caramel frappuccino, tall|280|4|coffee kape|serving|E
Starbucks java chip frappuccino, tall|330|5|coffee kape|serving|E
Milk tea with pearls, regular 500 ml|400|3|chatime gong cha coco macao serenitea boba|serving|E
Milk tea with pearls, large 700 ml|550|4|chatime gong cha coco macao serenitea boba|serving|E
Milk tea, no pearls, 500 ml|260|3|chatime gong cha coco macao serenitea|serving|E
Fruit tea, 500 ml|180|0|chatime gong cha|serving|E
Samgyupsal, pork belly, grilled|4.4|0.18|samgyeopsal korean liempo||E
Samgyupsal, lean beef, grilled|2.2|0.28|samgyeopsal korean baka woosamgyup||E
Pares with garlic rice and soup|720|33|beef baka meal|serving|E
Bacon cheeseburger, grilled patty|292|19|hamburger homemade|pc|G
Hotdog on a bun|293|11|sandwich ketchup|pc|G
7-Eleven Spicy Cheesy Hungarian on a bun|335|15|hotdog sandwich 711 sausage|pc|E
Sisig burger, homemade style|383|23|hamburger pork baboy butter|pc|E
Corned beef pandesal|212|8|sandwich bread|pc|G
Peanut butter on bread, 1 slice|145|6|sandwich tasty loaf|serving|G
Turks beef wrap|350|20|shawarma pita baka|pc|G
Zoie Sisilog|760|27|sisig silog java rice egg cheese sauce meal|serving|G
Original Pares beef pares, sinangag and soup|923|57|baka garlic rice meal|serving|G
Mr. Kebab beef and chicken kebab plate|619|34|chelo buttered rice tomato meal baka manok|serving|G
Kenny Rogers grilled fish, garlic rice and muffin|643|35|roasters cream dory meal|serving|G
Miguelito's avocado soft serve with cone|180|3|ice cream|pc|G
Vanilla soft serve with cone and choco droplets|186|4|ice cream miguelitos sundae|pc|G
Korean rice bite, tuna mayo|71|2|gimbap kimbap sushi|pc|G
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
# Chips & biscuits
Piattos|5|0.067|jack n jill potato chips||W
Piattos, 40g pack|200|2.7|jack n jill potato chips|pack|W
Piattos, 85g pack|425|5.7|jack n jill potato chips|pack|W
Nova|4.667|0.067|jack n jill multigrain chips||W
Nova, 40g pack|187|2.7|jack n jill multigrain chips|pack|W
Nova, 78g pack|364|5.2|jack n jill multigrain chips|pack|W
V-Cut|5.5|0.06|vcut jack n jill potato chips||E
V-Cut, 25g pack|138|1.5|vcut jack n jill potato chips|pack|E
V-Cut, 60g pack|330|3.6|vcut jack n jill potato chips|pack|E
Chippy|5.2|0.06|jack n jill corn chips barbecue||E
Chippy, 27g pack|140|1.6|jack n jill corn chips barbecue|pack|E
Chippy, 110g pack|572|6.6|jack n jill corn chips barbecue|pack|E
Mr. Chips|5.2|0.06|jack n jill nacho corn||E
Mr. Chips, 26g pack|135|1.6|jack n jill nacho corn|pack|E
Roller Coaster|5.2|0.04|jack n jill potato rings||E
Pic-A|5.2|0.06|jack n jill mix chips||E
Tostillas|5|0.065|jack n jill nacho tortilla||E
Chiz Curls|5.4|0.05|jack n jill cheese||E
Piknik shoestring potatoes|5.6|0.055|pik-nik ketchup fries can||E
Clover Chips|5.1|0.05|leslie's cheese chili barbecue||E
Clover Chips, 26g pack|133|1.3|leslie's cheese|pack|E
Cheezy|5.4|0.055|leslie's corn crunch||E
Farmer John potato chips|5.4|0.06|leslie's||E
Nacho King|5|0.06|leslie's tortilla||E
Oishi Prawn Crackers|4.333|0.067|kropek shrimp||L
Oishi Prawn Crackers, 60g pack|260|4|kropek shrimp|pack|L
Oishi Ridges|5.4|0.06|potato chips||E
Oishi Pillows, chocolate|4.7|0.06|cereal snack||E
Oishi Marty's Cracklin'|5.3|0.09|vegetarian chicharon||E
Oishi Fishda / Kirei|4.6|0.06|shrimp flakes||E
Oishi Bread Pan|4.8|0.09|toasted garlic||E
Boy Bawang cornick|5|0.08|corn nuts||E
Boy Bawang cornick, 100g pack|500|8|corn nuts|pack|E
Chicharon ni Mang Juan|5.4|0.08|jack n jill||E
Ding Dong mixed nuts|5.5|0.18|peanut snack||E
Nagaraya cracker nuts|5.2|0.15|peanuts coated||E
Growers peanuts|5.9|0.24|garlic mani||E
Happy peanuts|5.8|0.24|mani garlic||E
Lay's Classic|5.36|0.07|potato chips||E
Doritos Nacho Cheese|5.3|0.07|tortilla chips||E
Cheetos|5.7|0.07|cheese puffs||E
Ruffles|5.7|0.07|potato chips||E
Pringles Original|5.36|0.045|potato crisps||E
Tortillos|5|0.065|granny goose corn chips||E
Banana chips|5.2|0.02|sweetened saging||E
Fita crackers, 1 pack|143|2.5|biscuit m.y. san|pack|G
Fita crackers|4.8|0.08|biscuit m.y. san||E
SkyFlakes, by weight|4.92|0.09|crackers m.y. san||E
Hansel mocha sandwich|80|1|rebisco biscuit|pack|G
Hansel choco sandwich|150|2|rebisco biscuit|pack|E
Rebisco crackers|160|2.5|sandwich biscuit|pack|E
Cream-O|150|1.6|jack n jill chocolate sandwich cookie|pack|E
Oreo, 3 cookies|160|1.5|chocolate sandwich cookie|serving|E
Presto creams, peanut butter|160|2.5|jack n jill biscuit|pack|E
Magic Flakes|130|2.4|jack n jill crackers|pack|E
Magic Creams|140|2.2|jack n jill crackers|pack|E
Marie biscuit|4.4|0.075|fibisco||E
Choco Mucho|170|2|rebisco wafer bar chocolate|pc|E
Cloud 9|130|1.6|jack n jill chocolate bar|pc|E
Nips|4.8|0.045|jack n jill candy chocolate||E
Chocnut|25|0.8|king choc nut peanut candy|pc|E
Wafer Time|4.9|0.05|lemon square||E
Lemon Square cheesecake|120|2|cupcake|pc|E
Fudgee Barr|170|2|rebisco cake bar|pc|E
Quake bar|150|2|jack n jill cake|pc|E
Inipit|150|2.5|lemon square custard cake|pc|E
Whattatops|140|1.8|lemon square cupcake|pc|E
Gardenia Classic white bread|2.6|0.085|loaf slice||E
Gardenia High fiber wheat bread|2.45|0.1|loaf slice||E
Barquillos|4.3|0.06|wafer||E
# Grocery & instant
Lucky Me Pancit Canton, 60g pack|274|6.6|instant noodles original kalamansi chilimansi|pack|W
Lucky Me Pancit Canton, 80g pack|351|8|instant noodles xtra big calamansi|pack|G
Lucky Me Jjamppong|322|7|instant noodles jiamppong|pack|G
Lucky Me Beef mami, 55g pack|240|5.5|instant noodles soup|pack|E
Lucky Me Chicken mami, 55g pack|240|5.5|instant noodles soup|pack|E
Lucky Me La Paz batchoy cup|310|7|instant noodles|pack|E
Nissin Cup Noodles, beef, 60g|280|6|instant noodles|cup|G
Nissin Cup Noodles, spicy seafood, 60g|250|6|instant noodles|cup|L
Nissin Cup Noodles mini|190|4|instant noodles|cup|E
Payless Pancit Canton, 65g pack|290|6.5|instant noodles xtra big|pack|E
Quickchow noodles, 55g pack|245|5.5|instant pancit canton|pack|E
Samyang Buldak noodles, 140g pack|530|12|hot chicken ramen spicy|pack|E
Shin Ramyun, 120g pack|500|10|nongshim ramen noodles|pack|E
Indomie Mi Goreng, 80g pack|380|8|instant noodles|pack|E
Quaker instant oatmeal|3.8|0.13|oats||E
Rolled oats, dry|3.79|0.13|oatmeal quaker||E
Bear Brand sterilized milk, 200 ml|130|6|gatas can|can|E
Bear Brand powdered milk, by weight|4.636|0.152|gatas fortified||L
Bear Brand Adult Plus, 33g|140|6|gatas|serving|E
Birch Tree powdered milk, 33g|160|7|gatas|serving|E
Alaska condensada|3.2|0.06|condensed milk sweetened gatas||E
Alaska evaporada|1.34|0.06|evaporated milk gatas||G
Nestlé all purpose cream|2.4|0.025|table cream||E
Anchor full cream milk powder|5|0.25|gatas||E
Milo powder|4|0.11|chocolate malt||E
Milo Champion sachet, 24g|97|2.7|chocolate malt|sachet|E
Milo ready to drink, 180 ml|130|4|chocolate malt tetra|pack|E
Ovaltine powder|3.9|0.09|malt chocolate||E
Nescafé Classic, black, 2g|2|0.3|coffee kape stick|sachet|E
Nescafé 3-in-1 Original, 16g|73|1|coffee kape|sachet|W
Nescafé Creamy White, twin pack|130|1.5|coffee kape|sachet|E
Kopiko Brown Coffee, 25g|110|1|kape|sachet|W
Kopiko Blanca, 30g|140|1|kape creamy|sachet|E
Kopiko Black 3-in-1, 25g|110|1|kape|sachet|E
Kopiko 3-in-1, 20g|90|1|kape coffee|sachet|W
Kopiko 78°, 240 ml|100|1|kape bottle coffee|bottle|E
Kopiko candy|14|0|coffee|pc|G
Great Taste White, 30g|140|1|kape coffee|sachet|E
Great Taste 3-in-1|90|1|kape coffee|sachet|E
San Mig Coffee 3-in-1|80|1|kape|sachet|E
Coffee-Mate creamer, 5g|27|0.1|kape|sachet|E
Coke, regular|0.42|0|coca-cola soft drink|ml|E
Coke Zero|0|0|coca-cola soft drink sugar free|ml|G
Coke, 330 ml can|139|0|coca-cola soft drink|can|E
Sprite|0.4|0|soft drink|ml|E
Royal Tru-Orange|0.4|0|soft drink|ml|G
Pepsi|0.43|0|soft drink|ml|E
Mountain Dew|0.48|0|soft drink|ml|E
C2 green tea, 500 ml|180|0|iced tea apple lemon|bottle|E
C2 green tea, 230 ml|83|0|iced tea apple lemon|bottle|E
Lipton iced tea|0.3|0|bottle|ml|E
Zest-O, 200 ml|90|0|juice orange mango|pack|E
Tang orange, prepared, 1 glass|75|0|juice powder|glass|E
Del Monte pineapple juice|0.5|0.003|can|ml|E
Cobra energy drink, 350 ml|220|0|sting|bottle|E
Sting energy drink, 330 ml|210|0|cobra|bottle|E
Red Bull, 150 ml|100|0|energy drink|bottle|E
Pocari Sweat, 500 ml|125|0|sports drink|bottle|E
Dutch Mill yogurt drink, 180 ml|130|3|delight|bottle|E
Dutch Mill Delight, 100 ml|65|1|probiotic|bottle|E
Vitamilk soy milk, 300 ml|210|7|soya|bottle|E
San Miguel Pale Pilsen, 330 ml|145|1.2|beer|bottle|E
Red Horse beer, 330 ml|190|1.3|san miguel|bottle|E
Red Horse beer, 500 ml|285|2|san miguel mucho|bottle|E
San Mig Light, 330 ml|100|0.9|beer|bottle|E
Emperador brandy|2.15|0|light alcohol|ml|E
Ginebra San Miguel gin|2.3|0|alcohol|ml|E
Red wine|0.85|0.001|alcohol|ml|E
Tender Juicy hotdog|2.85|0.12|purefoods regular jumbo||E
Purefoods corned beef|2.5|0.17|canned karne norte||E
Argentina corned beef|2|0.13|canned karne norte cdo||E
CDO Karne Norte|1.9|0.12|corned beef canned||E
Delimondo corned beef|3|0.19|canned||E
Spam Classic|3.1|0.13|luncheon meat canned||E
Maling luncheon meat|2.9|0.11|canned||E
Argentina meat loaf|2.3|0.1|canned||E
Purefoods Vienna sausage|2.4|0.1|canned||E
Ligo sardines in tomato sauce|1.1|0.12|canned||E
Mega sardines in tomato sauce|1.1|0.12|canned||E
555 sardines in tomato sauce|1.1|0.12|canned||E
Spanish style sardines in oil|2.8|0.19|bottled montano||E
555 tuna adobo|1.3|0.16|canned||E
Century Tuna corned tuna|1.07|0.143|canned||W
Century bangus fillet in oil|2.6|0.19|canned milkfish||E
Reno liver spread|2.6|0.1|canned||E
Purefoods honeycured bacon, fried|5|0.33|||E
CDO sweet ham|1.7|0.14|||E
Eden cheese|3.2|0.11|filled processed keso||E
Magnolia Cheezee spread|2.8|0.08|cheese||E
Star margarine|6.5|0.005|||E
Lily's peanut butter|6|0.22|||E
Skippy peanut butter|5.9|0.22|||E
Nutella|5.39|0.06|hazelnut spread||E
Lady's Choice mayonnaise|6.5|0.01|real mayo||E
Lady's Choice sandwich spread|4|0.008|||E
Mang Tomas sauce|1.4|0.01|lechon sarsa||E
UFC banana ketchup|1.2|0.005|catsup||E
Silver Swan soy sauce|0.6|0.06|toyo||E
Datu Puti vinegar|0.2|0|suka||E
Oyster sauce|1|0.03|mama sita||E
Sweet chili sauce|2.2|0.005|||E
Honey|3.04|0.003|pulot||E
Strawberry jam|2.6|0.004|palaman||E
Coco jam|3|0.015|matamis sa bao||E
Magnolia ice cream, vanilla|2|0.035|gold label||E
Selecta ice cream, cookies & cream|2.1|0.035|super thick||E
Selecta Cornetto|200|2.5|ice cream cone|pc|E
Magnum almond|270|4|ice cream bar|pc|E
Corn flakes, Kellogg's|3.7|0.07|cereal||E
Koko Krunch|3.85|0.075|cereal nestle||E
Honey Stars|3.85|0.07|cereal nestle||E
`;
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const out = []; let cat = '';
for (const line of RAW.trim().split('\n')) {
  if (line[0] === '#') { cat = line.slice(1).trim(); continue; }
  const top = line[0] === '*';
  const [name, k, p, words, unit, src, fixed] = (top ? line.slice(1) : line).split('|');
  out.push({ id: fixed || slug(name), name, k: +k, p: +p, words: words || '', unit: unit || 'g', cat, top, src: src[0], est: src[1] !== 'p' });
}
// Shown first, in this order, until the app has learned what gets logged most.
const FIRST = 'brown-rice hard-boiled-egg mx3-coffee white-rice papaya-ripe popcorn-plain chicken-breast-tinola chicken-breast-adobo chicken-breast-turbo-broiled chicken-breast-lechon-manok-no-skin bangus-air-fried-meat pork-meat-cooked yakult milo banana-lakatan apple lettuce tinola-soup adobo-sauce potato-cooked coco-dark-chocolate-almonds mr-squirrel-almonds'.split(' ');
for (const f of out) { const i = FIRST.indexOf(f.id); f.rank = i >= 0 ? 4 + (FIRST.length - i) / 10 : f.top ? 3 : 0; }
root.FOODS = out;
if (typeof module !== 'undefined') module.exports = out;
})(typeof window !== 'undefined' ? window : globalThis);
