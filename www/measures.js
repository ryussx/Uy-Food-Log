/* Sizes for logging without a scale. Weights are the edible part, in the food's own unit (g or ml).
   Each rule: pattern on the food name, then [size, weight, source]. The first matching rule is used.
   Sources: F  FNRI / Pinggang Pinoy household measures   U  USDA   G  weights from past food logs
            N  Philippine egg grades, less the shell      L  product label   T  typical size */
(function (root) {
const veg = [['cup', 90, 'F'], ['½ cup', 45, 'F'], ['tbsp', 11, 'T']];
const dish = [['cup', 200, 'T'], ['½ cup', 100, 'T'], ['tbsp', 15, 'T']];
const meat = [['matchbox slice', 30, 'F'], ['cup, diced', 140, 'U']];
const slice = [['slice, FNRI size', 35, 'F'], ['large slice', 80, 'T'], ['matchbox piece', 30, 'F']];
const soup = [['cup', 240, 'T'], ['bowl', 350, 'T'], ['tbsp', 15, 'T']];
const sauce = [['tbsp', 15, 'T'], ['tsp', 5, 'T']];
const noodle = [['cup', 140, 'U'], ['plate', 250, 'T']];
const cake = [['slice', 80, 'T'], ['small slice', 45, 'T']];
const fish = (g, s = 'T') => [['pc', g, s], ['pc, large', Math.round(g * 1.6), 'T'], ['matchbox piece', 30, 'F']];
const pc = (g, s = 'T') => [['pc', g, s]];
const cut = (a, b, small) => [[/no skin|skin and breading removed/i, [['pc', b, 'T'], ...small, ...meat]], [/./, [['pc', a, 'T'], ...small, ...meat]]];
const RULES = [
  // eggs
  [/^(hard-boiled egg|poached egg)|^egg, chicken, whole, boiled/i, [['pc, medium', 51, 'N'], ['pc, small', 46, 'N'], ['pc, large', 55, 'N'], ['pc, extra large', 60, 'N']]],
  [/^fried egg/i, [['pc, medium', 47, 'N'], ['pc, small', 42, 'N'], ['pc, large', 51, 'N'], ['pc, extra large', 55, 'N']]],
  [/^(scrambled egg|omelette)/i, [['egg', 55, 'T'], ['cup', 160, 'T']]],
  [/^egg white/i, [['pc, medium', 33, 'T'], ['pc, large', 36, 'T']]], [/^egg yolk/i, [['pc, medium', 17, 'T'], ['pc, large', 18, 'T']]],
  [/salted egg|egg, duck, whole, salted/i, pc(60, 'G')], [/quail egg|egg, quail, boiled/i, pc(9, 'U')], [/^balut|egg, duck, fertilized, boiled/i, pc(65)], [/^penoy|infertile, boiled/i, pc(60)],
  // ready dishes that would match a rule further down
  [/^(ginisang|adobong (kangkong|sitaw|talong)|talbos ng kamote with|ginataang (kalabasa|sigarilyas|langka|puso)|pinakbet$|chopsuey|laing|saluyot with|gising|poqui|japanese curry|pork giniling with)/i, [['cup', 150, 'T'], ['½ cup', 75, 'T'], ['tbsp', 15, 'T']]],
  [/crispy pata|dinuguan|ox brain/i, dish], [/samgyupsal/i, [['strip', 15, 'T'], ['matchbox slice', 30, 'F']]], [/ketchup|mang tomas|oyster sauce|chili sauce|peri-peri sauce|hot sauce/i, sauce], [/nougat/i, [['pc', 10, 'G']]],
  [/silog\b/i, [['plate', 350, 'T']]], [/sushi|maki/i, pc(25)], [/quesadilla/i, [['slice', 70, 'G']]], [/pizza/i, [['slice', 95, 'T'], ['small slice', 60, 'T']]], [/lasagna/i, [['slice', 93, 'G']]],
  [/shawarma|twister|burrito/i, [['wrap', 180, 'T']]], [/dokito|sandwich|yumburger|cheeseburger|hamburger sandwich/i, pc(115, 'G')], [/burger patty|beef patty/i, pc(45)], [/^burger bun/i, pc(50)],
  [/burger steak/i, [['patty with gravy', 60, 'G']]], [/potato|fries/i, null],
  // chicken
  [/nuggets|hot shots/i, pc(20, 'G')], [/meatball|chicken ball/i, pc(15)], [/tenders/i, pc(40)], [/chickenjoy|fried chicken, by weight|KFC (original|hot)|KFC fried/i, [['pc', 120, 'T'], ['pc, small', 70, 'T']]],
  [/isaw|intestine, bbq/i, [['stick', 25, 'T']]],
  [/chicken wing/i, 0, cut(45, 32, [['pc, small', 25, 'F']])],
  [/chicken breast|peri-peri chicken breast/i, 0, cut(110, 95, [['¼ breast', 30, 'F']])],
  [/chicken thigh/i, 0, cut(80, 68, [])], [/chicken drumstick/i, 0, cut(55, 46, [['pc, small', 30, 'F']])], [/chicken leg quarter/i, 0, cut(140, 118, [])],
  [/inasal, pecho/i, [['pc', 150, 'G'], ...meat]], [/inasal, paa/i, [['pc', 130, 'T'], ...meat]], [/inasal, pakpak/i, [['pc', 45, 'T']]],
  [/kenny rogers roast|litson manok|chooks-to-go|max's fried/i, [['quarter', 180, 'T'], ...meat]], [/chicken neck/i, pc(25)], [/chicken (liver|gizzard)/i, pc(22, 'U')], [/chicken feet/i, pc(35)], [/chicken heart/i, pc(6)],
  [/chicken skin/i, [['tbsp, crushed', 5, 'T'], ['pc', 15, 'T']]],
  // processed and street food
  [/hotdog|cheesedog|frankfurter|vienna/i, [['pc, regular', 30, 'G'], ['pc, jumbo', 60, 'T']]], [/luncheon|spam|maling|meat loaf/i, [['slice', 30, 'G']]], [/\bham\b/i, [['slice', 12, 'G']]], [/bacon/i, [['strip', 8, 'U']]], [/longgani?sa/i, pc(35)], [/tocino/i, [['slice', 25, 'T'], ['cup', 140, 'T']]],
  [/shanghai/i, pc(15)], [/lumpiang (togue|gulay)/i, pc(45)], [/lumpiang sariwa/i, pc(120)], [/ukoy/i, pc(40)], [/beef siomai/i, pc(26, 'G')], [/siomai/i, pc(20, 'G')], [/siopao/i, [['pc', 120, 'T'], ['pc, small', 60, 'T']]], [/fish ?ball|squid ball/i, pc(10, 'G')], [/kikiam/i, pc(15)], [/kwek-kwek/i, pc(20)], [/tokneneng/i, pc(65)], [/crabstick|fish tofu/i, pc(17)], [/shabu-shabu mix/i, pc(15)],
  [/^tofu|tokwa/i, [['block', 100, 'T'], ['slice', 30, 'T'], ['cup, cubed', 150, 'T']]],
  // fish and seafood
  [/bangus sisig|^sisig|dinakdakan|bopis/i, [['cup', 160, 'T'], ['tbsp', 15, 'T']]],
  [/galunggong|hasa-hasa|dalagang bukid/i, fish(35, 'F')], [/matambaka|alumahan|bisugo|hiwas|espada/i, fish(45)], [/sapsap|tamban/i, fish(17, 'F')], [/tawilis/i, pc(10)], [/salay-salay/i, fish(25)], [/hito/i, fish(70, 'F')], [/tilapia/i, [['pc, medium', 90, 'T'], ['pc, small', 17, 'F'], ['pc, large', 150, 'T'], ['matchbox piece', 30, 'F']]], [/tulingan|pampano/i, fish(110)],
  [/daing na bangus/i, [['half bangus', 130, 'T'], ...slice]], [/salmon|bangus|milkfish|tanigue|lapu-lapu|maya-maya|talakitok|dalag|tambakol|tuna, fresh|deep-fried fish|fish fillet|grilled fish|tangigi/i, slice],
  [/tuyo/i, pc(10)], [/dilis|hibi|alamang/i, [['tbsp', 5, 'T']]], [/century tuna|corned tuna|tuna flakes|555 tuna/i, [['can, 180g', 168, 'G'], ['½ can', 84, 'G'], ['tbsp', 15, 'T']]], [/sardines/i, [['can, 155g', 155, 'T'], ['pc', 40, 'T']]],
  [/shrimp|hipon/i, [['pc, medium', 6, 'T'], ['pc, large', 12, 'T'], ['cup', 145, 'T']]], [/tahong|mussel/i, [['pc', 5, 'T'], ['cup', 150, 'T']]], [/clams/i, [['pc', 3, 'T'], ['cup', 160, 'T']]], [/oyster(s)?,/i, pc(12)], [/crab, boiled/i, [['pc, meat only', 60, 'T'], ['cup', 118, 'U']]], [/calamares/i, [['ring', 8, 'T'], ['cup', 100, 'T']]], [/squid|pusit|octopus/i, [['pc, small', 25, 'T'], ['cup', 150, 'T']]],
  // meat
  [/pork chop/i, [['pc', 90, 'T'], ...meat]], [/barbecue|bbq/i, [['stick', 40, 'T'], ...meat]], [/ribs/i, [['rib', 35, 'T'], ...meat]], [/liempo/i, [['strip', 100, 'T'], ...meat]], [/chelo kebab|kebab$/i, [['stick', 80, 'T']]], [/embotido|morcon|rellenong bangus|rellenong manok/i, [['slice', 40, 'T']]], [/rellenong talong|tortang/i, [['pc', 100, 'T']]], [/katsu/i, pc(110)],
  [/corned beef|karne norte/i, [['tbsp', 15, 'T'], ['½ cup', 80, 'T'], ['can, 150g', 150, 'T']]], [/giniling|ground (pork|beef|chicken)/i, [['tbsp', 12, 'T'], ['½ cup', 70, 'T'], ['cup', 140, 'T']]],
  // rice, bread, noodles
  [/rice cake|rice bran|rice flour|rice crisp|rice crack|rice noodle/i, null],
  [/champorado|lugaw|arroz caldo|congee|sopas|misua|mami\b|lomi\b|batchoy|pancit molo/i, soup],
  [/^(brown|white|garlic|java|fried|biryani|inato|adobo|bagoong|tinapa) rice|sinangag|^rice, .*(boiled|cooked)|valenciana|bringhe|garlic rice|chao fan/i, [['cup', 160, 'F'], ['½ cup', 80, 'F'], ['tbsp', 12, 'T']]],
  [/pandesal|pan de sal/i, [['pc', 30, 'T'], ['pc, small', 17, 'F'], ['pc, large', 45, 'T']]], [/baguette/i, [['slice', 20, 'G']]], [/garlic bread/i, pc(10)], [/loaf|white bread|wheat bread|marby/i, [['slice', 25, 'G'], ['slice, thin', 17, 'F']]], [/pan de coco|cheese bread|spanish bread/i, pc(45)], [/ensaymada/i, pc(60)], [/pancake|hotcake/i, pc(40)], [/instant noodles, dry/i, [['pack', 60, 'L']]],
  [/pancit|palabok|spaghetti|carbonara|pasta|noodles|japchae|sotanghon|miki|odong|macaroni/i, noodle],
  // fruit
  [/banana, lakatan/i, [['pc', 55, 'G'], ['pc, small', 40, 'F'], ['pc, large', 75, 'T']]], [/banana, latundan/i, [['pc', 40, 'F']]], [/banana cue/i, [['pc', 50, 'T'], ['stick', 100, 'T']]], [/saba banana|banana, saba/i, [['pc', 40, 'F'], ['pc, large', 65, 'T']]], [/camote cue/i, [['stick', 100, 'T']]], [/turon/i, pc(60)],
  [/^mango, (ripe|indian)|^mango, .*ripe/i, [['cheek (pisngi)', 60, 'T'], ['pc, medium', 130, 'T'], ['cup', 165, 'U']]], [/^papaya, ripe/i, [['slice', 85, 'T'], ['cup, cubed', 145, 'U']]], [/^apple$/i, [['pc, medium', 182, 'U'], ['pc, small', 149, 'U'], ['small, FNRI size', 65, 'F']]], [/^watermelon/i, [['slice', 140, 'T'], ['cup', 152, 'U']]], [/^pineapple$/i, [['slice', 75, 'T'], ['cup', 165, 'U']]], [/^pomelo/i, [['segment', 30, 'T'], ['cup', 190, 'U']]], [/^orange$/i, [['pc, medium', 131, 'U'], ['pc, small', 96, 'U']]], [/^grapes/i, [['pc', 5, 'U'], ['cup', 151, 'U']]], [/^avocado/i, [['half', 100, 'U'], ['cup', 150, 'U']]], [/^guava$/i, pc(55, 'U')], [/^rambutan$/i, pc(10)], [/^lychee$/i, pc(9.6, 'U')], [/^lanzones/i, pc(8)], [/^blueberries/i, [['cup', 148, 'U'], ['tbsp', 9, 'T']]], [/^melon$/i, [['slice', 100, 'T'], ['cup', 160, 'U']]], [/fruit salad|buko salad|buko pandan|coffee jelly/i, [['cup', 180, 'T'], ['tbsp', 18, 'T']]],
  // vegetables
  [/^lettuce/i, [['cup, raw', 25, 'F'], ['leaf', 8, 'T']]], [/^cucumber/i, [['cup, sliced', 104, 'U'], ['slice', 6, 'T'], ['pc, medium', 200, 'T']]], [/^tomato$/i, [['pc', 45, 'T'], ['slice', 12, 'T']]], [/^onion$/i, [['pc, small', 50, 'T'], ['tbsp', 10, 'U']]], [/^corn$/i, [['cob', 100, 'T'], ['cup', 149, 'U'], ['tbsp', 10, 'T']]], [/^kamote/i, [['pc, small', 80, 'T'], ['cup', 160, 'T']]], [/^singkamas/i, [['cup, sliced', 120, 'U']]],
  [/caesar salad|ensalada|kinilaw na puso/i, [['cup', 120, 'T']]], [/munggo|mung ?bean/i, dish],
  // fats, sauces, spreads
  [/cooking oil|chicken oil/i, [['tbsp', 13.6, 'U'], ['tsp', 4.5, 'U']]], [/^butter$|margarine/i, [['tbsp', 14.2, 'U'], ['tsp', 4.7, 'U']]], [/mayonnaise|sandwich spread/i, [['tbsp', 13.8, 'U'], ['tsp', 4.6, 'U']]], [/^sugar/i, [['tsp', 4.2, 'U'], ['tbsp', 12.5, 'U']]], [/peanut butter|nutella/i, [['tbsp', 16, 'U'], ['tsp', 5.3, 'U']]], [/honey|syrup|jam|condensada/i, [['tbsp', 20, 'U'], ['tsp', 7, 'U']]], [/soy sauce|vinegar|patis|knorr seasoning|evapora|cream$|cheez?e spread|cheezee|liver spread|atchara|gravy/i, sauce],
  [/kesong puti|cheese slice|eden cheese/i, [['slice', 12.5, 'G'], ['cube', 15, 'T']]], [/yogurt dip|yogurt sauce|hummus/i, sauce], [/yogurt/i, [['cup', 245, 'U'], ['tbsp', 15, 'U']]], [/powdered milk|milk powder|milo powder|ovaltine|soup, dry mix/i, [['tbsp', 10, 'G'], ['tsp', 3.3, 'G']]], [/ice cream|sundae/i, [['scoop', 66, 'T'], ['cup', 133, 'U']]],
  // nuts, sweets, snacks
  [/coco dark chocolate/i, pc(5.2, 'G')], [/beryl/i, pc(3)], [/goya/i, pc(3)], [/almonds/i, [['pc', 1.2, 'U'], ['handful', 28, 'U']]], [/cashews/i, [['pc', 1.6, 'U'], ['handful', 28, 'U']]], [/peanuts|mixed nuts|cracker nuts|cornick/i, [['handful', 28, 'U'], ['tbsp', 9, 'U']]],
  [/^(dark|milk) chocolate$/i, [['square', 8, 'T']]], [/patchi/i, pc(3.6, 'G')], [/nips/i, pc(1, 'G')], [/hard candy/i, pc(3.5, 'G')], [/marshmallow/i, [['pc', 7, 'U'], ['tsp, mini', 8, 'G']]], [/stick-o|barquillos/i, pc(6)],
  [/popcorn/i, [['cup', 8, 'U'], ['bowl', 25, 'T']]], [/crinkle/i, [['pc', 15, 'T'], ['pc, small', 6, 'G']]], [/^cookie$|marie|pepero/i, pc(12)], [/brownie/i, pc(30)], [/munchkin/i, [['munchkin', 15, 'G'], ['donut', 55, 'T']]], [/^muffin/i, pc(43, 'G')], [/^puto$/i, [['pc, small', 15, 'G'], ['pc', 40, 'T']]], [/biko|kalamay|sapin/i, [['slice', 40, 'F']]], [/hopia/i, pc(24, 'G')], [/suman|puto bumbong/i, pc(60)], [/bibingka$/i, pc(110)], [/palitaw|pichi|espasol/i, pc(30)], [/leche flan|maja blanca|cassava cake|tikoy|graham|sans rival/i, [['slice', 50, 'T']]], [/buko pie/i, pc(45)], [/cake|roll$|black forest/i, cake], [/ube halaya/i, [['tbsp', 20, 'T']]],
  [/halo-halo|mais con yelo/i, [['glass', 300, 'T']]], [/taho/i, [['cup', 200, 'T']]], [/bilo-bilo|ginataang mais/i, soup],
  [/corn flakes|koko krunch|honey stars/i, [['cup', 30, 'T']]], [/oat/i, [['½ cup, dry', 40, 'U'], ['tbsp', 5, 'U']]], [/athlene/i, [['scoop', 30.1, 'L']]],
  [/skyflakes|fita|crackers/i, pc(6)], [/chicharon|chips|v-cut|nova|piattos|chippy|curls|cheezy|cheetos|doritos|ruffles|lay's|pringles|piknik|ridges|roller|pic-a|tostillas|tortillos|farmer john|nacho|clover|pillows|cracklin|fishda|bread pan|shingaling|wafer/i, [['handful', 15, 'T'], ['cup', 25, 'T']]]
];
const POTATO = [[/potato, (cooked|turbo)/i, [['pc, medium', 136, 'U'], ['pc, small', 60, 'T'], ['½ cup', 78, 'U']]], [/wedges|mojos|waves/i, pc(20)], [/mashed/i, [['cup', 210, 'U'], ['½ cup', 105, 'U']]], [/shoestring|chips/i, [['handful', 15, 'T'], ['cup', 25, 'T']]], [/fries/i, [['small order', 70, 'T'], ['medium order', 110, 'T'], ['pc', 2.2, 'G']]]];
const BY_CAT = {
  'Rice & grains': [['cup', 160, 'F']], 'Chicken': meat, 'Pork & beef': meat, 'Fish & seafood': [['matchbox piece', 30, 'F'], ['slice, FNRI size', 35, 'F']], 'Vegetables': veg, 'Filipino dishes': dish
};
const NOT = /\braw\b|dried|\bdry\b|powder|flour|canned|smoked|, daing|, tuyo|tinapa|uncooked/i;
const pick = (rules, n) => { for (const [re, list, sub] of rules) if (re.test(n)) return sub ? pick(sub, n) : list; };
// Standard sizes for a food: [{l, g, s}]
root.sizesFor = f => {
  const mk = l => (l || []).map(([l, g, s]) => ({ l, g, s }));
  if (f.unit === 'ml') return mk(/whisky|brandy|\bgin\b/i.test(f.name) ? [['shot', 45, 'G']] : [['glass', 240, 'T'], ['can', 330, 'L'], ['cup', 200, 'T']]);
  if (f.unit !== 'g' || /^(my|off)-/.test(f.id)) return [];
  const n = f.name.replace(/\s*\(.*$/, m => ' ' + m);
  if (f.m) return f.m.split(';').map(x => { const i = x.lastIndexOf('='); return { l: x.slice(0, i), g: +x.slice(i + 1), s: 'U' }; });
  if (/^us-/.test(f.id)) return [];
  if (/^ph-/.test(f.id) && NOT.test(n)) return [];
  if (/potato|fries|mojos/i.test(n)) { const p = pick(POTATO, n); if (p) return mk(p); }
  if (/soup|broth|sabaw/i.test(n) && !/dry mix/i.test(n) || f.cat === 'Drinks') return mk(soup);
  if (f.cat === 'Soups & sauces' && /sauce/i.test(n)) return mk(sauce);
  const l = pick(RULES, n);
  return mk(l === undefined || l === null ? BY_CAT[f.cat] : l);
};
root.SIZE_SRC = { F: 'FNRI', U: 'USDA', G: 'your log', N: 'Philippine egg grades', L: 'label', T: 'typical size', Y: 'your size' };
if (typeof module !== 'undefined') module.exports = root.sizesFor;
})(typeof window !== 'undefined' ? window : globalThis);
