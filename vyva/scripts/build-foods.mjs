// Gera shared/data/foods.json a partir das fontes publicadas.
// Uso: node scripts/build-foods.mjs <taco.json> <usda-sr-legacy.json>
// Os valores numéricos NUNCA são digitados aqui: vêm das bases. Só os nomes em português do USDA são traduções.
import fs from 'node:fs';
const taco = JSON.parse(fs.readFileSync(process.argv[2]));
const usda = JSON.parse(fs.readFileSync(process.argv[3])).filter((x) => x.source === 'usda_sr_legacy');
const v = (x) => (x == null ? null : typeof x === 'object' ? 'tr' : x);
const sat = new Map();
const fa = taco.p.tables.fatty_acids;
for (const r of fa.foods ?? fa.rows ?? []) sat.set(r.id ?? r.taco_id, r.v[fa.columns.findIndex((c) => c.key === 'saturated_g')]);
const measures = new Map(taco.h.foods.map((h) => [h.taco_id, h.measures.map((m) => [m.measure, m.grams, m.source_description])]));
const clean = (s) => s.replace(/\s+/g, ' ').replace(/ ,/g, ',').replace('mingnon', 'mignon').trim();
const foods = taco.f.foods.map((x) => {
  const n = x.nutrients;
  return { id: `t${x.id}`, s: 'T', n: clean(x.name), c: x.category, p: x.preparation ?? null,
    v: [n.energy_kcal, n.protein_g, n.carbohydrate_g, n.lipids_g, n.dietary_fiber_g, sat.get(x.id) ?? null, n.sodium_mg, n.calcium_mg, n.iron_mg, n.potassium_mg, n.vitamin_c_mg].map(v),
    ...(measures.has(x.id) ? { m: measures.get(x.id) } : {}) };
});
// [nome pt, categoria, preparo, descrição USDA exata, id TACO cujas medidas POF valem para o mesmo alimento]
const U = [
 ['Leite de vaca, integral (3,25% de gordura)','Leite e derivados',null,'Milk, whole, 3.25% milkfat, without added vitamin A and vitamin D',458],
 ['Leite de vaca, semidesnatado (2%)','Leite e derivados',null,'Milk, reduced fat, fluid, 2% milkfat, without added vitamin A and vitamin D',458],
 ['Leite de vaca, desnatado','Leite e derivados',null,'Milk, nonfat, fluid, without added vitamin A and vitamin D (fat free or skim)',457],
 ['Iogurte grego, natural, integral','Leite e derivados',null,'Yogurt, Greek, plain, whole milk',448],
 ['Iogurte grego, natural, baixo teor de gordura','Leite e derivados',null,'Yogurt, Greek, plain, lowfat',448],
 ['Iogurte grego, natural, zero gordura','Leite e derivados',null,'Yogurt, Greek, plain, nonfat',448],
 ['Queijo cottage, tradicional','Leite e derivados',null,'Cheese, cottage, creamed, large or small curd'],
 ['Queijo cottage, light (1%)','Leite e derivados',null,'Cheese, cottage, lowfat, 1% milkfat'],
 ['Cream cheese, tradicional','Leite e derivados',null,'Cheese, cream'],
 ['Cream cheese, light','Leite e derivados',null,'Cheese, cream, low fat'],
 ['Queijo cheddar','Leite e derivados',null,'Cheese, cheddar'],
 ['Whey protein em pó (genérico)','Suplementos',null,'Beverages, Protein powder whey based'],
 ['Whey protein isolado em pó (genérico)','Suplementos',null,'Beverages, Whey protein powder isolate'],
 ['Farelo de aveia','Cereais e derivados','cru','Oat bran, raw'],
 ['Granola caseira','Cereais e derivados',null,'Cereals ready-to-eat, granola, homemade'],
 ['Quinoa, cozida','Cereais e derivados','cozido','Quinoa, cooked'],
 ['Quinoa, crua','Cereais e derivados','cru','Quinoa, uncooked'],
 ['Cuscuz marroquino, cozido','Cereais e derivados','cozido','Couscous, cooked'],
 ['Trigo para quibe (bulgur), cozido','Cereais e derivados','cozido','Bulgur, cooked'],
 ['Macarrão integral, cozido','Cereais e derivados','cozido','Pasta, whole-wheat, cooked'],
 ['Tortilha de trigo (wrap)','Cereais e derivados',null,'Tortillas, ready-to-bake or -fry, flour, shelf stable'],
 ['Tortilha de trigo integral (wrap)','Cereais e derivados',null,'Tortillas, ready-to-bake or -fry, whole wheat'],
 ['Tortilha de milho','Cereais e derivados',null,'Tortillas, ready-to-bake or -fry, corn'],
 ['Biscoito de arroz integral, sem sal','Cereais e derivados',null,'Snacks, rice cakes, brown rice, plain, unsalted'],
 ['Pipoca sem óleo (ar quente)','Cereais e derivados',null,'Snacks, popcorn, air-popped'],
 ['Pão sírio integral','Cereais e derivados',null,'Bread, pita, whole-wheat'],
 ['Batata-doce, assada com casca (polpa)','Verduras, hortaliças e derivados','assado','Sweet potato, cooked, baked in skin, flesh, without salt',88],
 ['Batata inglesa, assada com casca','Verduras, hortaliças e derivados','assado','Potatoes, baked, flesh and skin, without salt',91],
 ['Milho verde, cozido','Cereais e derivados','cozido','Corn, sweet, yellow, cooked, boiled',45],
 ['Aspargo, cozido','Verduras, hortaliças e derivados','cozido','Asparagus, cooked, boiled, drained'],
 ['Cogumelo champignon, cru','Verduras, hortaliças e derivados','cru','Mushrooms, white, raw'],
 ['Cogumelo champignon, salteado','Verduras, hortaliças e derivados','refogado','Mushrooms, white, stir-fried'],
 ['Espinafre, cozido','Verduras, hortaliças e derivados','cozido','Spinach, cooked, boiled, drained, without salt'],
 ['Couve kale, crua','Verduras, hortaliças e derivados','cru','Kale, raw'],
 ['Ervilha fresca, cozida','Leguminosas e derivados','cozido','Peas, green, cooked, boiled, drained',560],
 ['Soja em grão, cozida','Leguminosas e derivados','cozido','Soybeans, mature cooked, boiled, without salt'],
 ['Edamame, cozido','Leguminosas e derivados','cozido','Edamame, frozen, prepared'],
 ['Tempeh','Leguminosas e derivados',null,'Tempeh'],
 ['Homus','Leguminosas e derivados',null,'Hummus, commercial'],
 ['Mirtilo (blueberry), cru','Frutas e derivados','cru','Blueberries, raw'],
 ['Framboesa, crua','Frutas e derivados','cru','Raspberries, raw'],
 ['Amora-preta, crua','Frutas e derivados','cru','Blackberries, raw'],
 ['Cereja, crua','Frutas e derivados','cru','Cherries, sweet, raw'],
 ['Tâmara medjool','Frutas e derivados',null,'Dates, medjool'],
 ['Cranberry desidratado, adoçado','Frutas e derivados',null,'Cranberries, dried, sweetened'],
 ['Damasco seco','Frutas e derivados',null,'Apricots, dried, sulfured, uncooked'],
 ['Chia, semente','Nozes e sementes',null,'Seeds, chia seeds, dried'],
 ['Amêndoa, crua','Nozes e sementes','cru','Nuts, almonds'],
 ['Pistache, cru','Nozes e sementes','cru','Nuts, pistachio nuts, raw'],
 ['Avelã','Nozes e sementes',null,'Nuts, hazelnuts or filberts'],
 ['Macadâmia, crua','Nozes e sementes','cru','Nuts, macadamia nuts, raw'],
 ['Semente de girassol, sem casca','Nozes e sementes',null,'Seeds, sunflower seed kernels, dried'],
 ['Semente de abóbora, sem casca','Nozes e sementes',null,'Seeds, pumpkin and squash seed kernels, dried'],
 ['Pasta de amendoim integral, sem sal','Nozes e sementes',null,'Peanut butter, smooth style, without salt'],
 ['Tahine (pasta de gergelim)','Nozes e sementes',null,'Seeds, sesame butter, tahini, from roasted and toasted kernels (most common type)'],
 ['Óleo de coco','Gorduras e óleos',null,'Oil, coconut'],
 ['Óleo de abacate','Gorduras e óleos',null,'Oil, avocado'],
 ['Atum em água, drenado','Pescados e frutos do mar',null,'Fish, tuna, light, canned in water, drained solids',277],
 ['Tilápia, assada/grelhada','Pescados e frutos do mar','grelhado','Fish, tilapia, cooked, dry heat'],
 ['Truta arco-íris de cativeiro, assada/grelhada','Pescados e frutos do mar','grelhado','Fish, trout, rainbow, farmed, cooked'],
 ['Bebida de amêndoas, sem açúcar','Bebidas (alcoólicas e não alcoólicas)',null,'Beverages, almond milk, unsweetened, shelf stable'],
 ['Café expresso, sem açúcar','Bebidas (alcoólicas e não alcoólicas)',null,'Beverages, coffee, brewed, espresso, restaurant-prepared'],
 ['Vinho tinto','Bebidas (alcoólicas e não alcoólicas)',null,'Alcoholic beverage, wine, table, red'],
 ['Chocolate amargo, 70–85% cacau','Produtos açucarados',null,'Chocolate, dark, 70-85% cacao solids'],
 ['Gelatina preparada com água','Produtos açucarados',null,'Gelatin desserts, dry mix, prepared with water'],
 ['Ketchup','Miscelâneas',null,'Catsup'],
 ['Mostarda amarela','Miscelâneas',null,'Mustard, prepared, yellow'],
 ['Pizza de mussarela, massa tradicional (rede)','Alimentos preparados',null,'Fast Food, Pizza Chain, 14" pizza, cheese topping, regular crust'],
 ['Hambúrguer com pão e molhos (lanchonete)','Alimentos preparados',null,'Fast foods, hamburger, single, large patty, with condiments'],
];
U.forEach(([n, c, p, d, m], i) => {
  const x = usda.find((y) => y.name === d);
  if (!x) throw new Error('USDA sem correspondência exata: ' + d);
  foods.push({ id: `u${i + 1}`, s: 'U', n, c, p, o: d,
    v: [x.kcal_per_100g, x.protein_g, x.carbs_g, x.fat_g, x.fiber_g, x.saturated_fat_g, x.salt_g == null ? null : Math.round(x.salt_g * 400), null, null, null, null],
    ...(m && measures.has(m) ? { m: measures.get(m) } : {}) });
});
fs.writeFileSync('shared/data/foods.json', '[\n' + foods.map((f) => JSON.stringify(f)).join(',\n') + '\n]\n');
console.log(foods.length, 'alimentos;', foods.filter((f) => f.m).length, 'com medidas caseiras;', foods.filter((f) => f.v[5] != null).length, 'com gordura saturada');
