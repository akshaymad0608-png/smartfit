/**
 * Everyday Indian foods, worked out from their raw ingredients.
 *
 * Ingredient values are per 100 g of the raw edible food, from the Indian Food
 * Composition Tables 2017 (ICMR-NIN); `ifct` is the food code in that book.
 * Energy is published in kJ and converted here at 4.184 kJ per kcal. Three
 * ingredients are not in the book: cooking fat (9 kcal per g), sugar (4 kcal
 * per g) and soya chunks (typical pack label).
 *
 * The calculator, the articles and the static HTML all read this file, so a
 * number can only be changed in one place.
 */
export interface Nutrients {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fibre: number;
}

export const INGREDIENTS = {
  atta: { kcal: 320, protein: 10.6, carbs: 64.2, fat: 1.5, fibre: 11.4, ifct: 'A019' }, // Wheat flour, atta
  rice: { kcal: 356, protein: 7.9, carbs: 78.2, fat: 0.5, fibre: 2.8, ifct: 'A015' }, // Rice, raw, milled
  parboiled: { kcal: 352, protein: 7.8, carbs: 77.2, fat: 0.6, fibre: 3.7, ifct: 'A014' }, // Rice, parboiled, milled
  poha: { kcal: 354, protein: 7.4, carbs: 76.8, fat: 1.1, fibre: 3.5, ifct: 'A011' }, // Rice flakes
  suji: { kcal: 334, protein: 11.4, carbs: 68.4, fat: 0.7, fibre: 9.7, ifct: 'A022' }, // Wheat, semolina
  chanaDal: { kcal: 329, protein: 21.6, carbs: 46.7, fat: 5.3, fibre: 15.2, ifct: 'B001' }, // Bengal gram, dal
  kalaChana: { kcal: 287, protein: 18.8, carbs: 39.6, fat: 5.1, fibre: 25.2, ifct: 'B002' }, // Bengal gram, whole
  uradDal: { kcal: 324, protein: 23.1, carbs: 51, fat: 1.7, fibre: 11.9, ifct: 'B003' }, // Black gram, dal
  moongDal: { kcal: 326, protein: 23.9, carbs: 52.6, fat: 1.4, fibre: 9.4, ifct: 'B010' }, // Green gram, dal
  moong: { kcal: 294, protein: 22.5, carbs: 46.1, fat: 1.1, fibre: 17, ifct: 'B011' }, // Green gram, whole
  masoorDal: { kcal: 322, protein: 24.4, carbs: 52.5, fat: 0.8, fibre: 10.4, ifct: 'B013' }, // Lentil dal
  rajma: { kcal: 299, protein: 19.9, carbs: 48.6, fat: 1.8, fibre: 16.6, ifct: 'B020' }, // Rajmah, red
  toorDal: { kcal: 331, protein: 21.7, carbs: 55.2, fat: 1.6, fibre: 9.1, ifct: 'B021' }, // Red gram, dal
  horseGram: { kcal: 330, protein: 21.7, carbs: 57.2, fat: 0.6, fibre: 7.9, ifct: 'B012' }, // Horse gram, whole
  soyaBean: { kcal: 377, protein: 37.8, carbs: 10.2, fat: 19.4, fibre: 22.6, ifct: 'B025' }, // Soya bean, white
  peanut: { kcal: 520, protein: 23.6, carbs: 17.3, fat: 39.6, fibre: 10.4, ifct: 'H012' }, // Ground nut
  almond: { kcal: 609, protein: 18.4, carbs: 3, fat: 58.5, fibre: 13.1, ifct: 'H001' }, // Almond
  cowMilk: { kcal: 73, protein: 3.3, carbs: 4.9, fat: 4.5, fibre: 0, ifct: 'L002' }, // Milk, whole, Cow
  buffaloMilk: { kcal: 107, protein: 3.7, carbs: 8.4, fat: 6.6, fibre: 0, ifct: 'L001' }, // Milk, whole, Buffalo
  paneer: { kcal: 258, protein: 18.9, carbs: 12.4, fat: 14.8, fibre: 0, ifct: 'L003' }, // Paneer
  egg: { kcal: 148, protein: 13.4, carbs: 0, fat: 10.5, fibre: 0, ifct: 'M004' }, // Egg, poultry, whole, boiled
  chicken: { kcal: 168, protein: 21.8, carbs: 0, fat: 9, fibre: 0, ifct: 'N003' }, // Chicken, poultry, breast, skinless
  potato: { kcal: 70, protein: 1.5, carbs: 14.9, fat: 0.2, fibre: 1.7, ifct: 'F006' }, // Potato, brown skin, big
  onion: { kcal: 48, protein: 1.5, carbs: 9.6, fat: 0.2, fibre: 2.5, ifct: 'G017' }, // Onion, big
  peas: { kcal: 81, protein: 7.2, carbs: 11.9, fat: 0.1, fibre: 6.3, ifct: 'D061' }, // Peas, fresh
  banana: { kcal: 105, protein: 1.2, carbs: 23.6, fat: 0.3, fibre: 1.9, ifct: 'E012' }, // Banana, ripe, robusta
  jaggery: { kcal: 354, protein: 1.9, carbs: 84.9, fat: 0.2, fibre: 0, ifct: 'I001' }, // Jaggery, cane
  fatOrOil: { kcal: 900, protein: 0, carbs: 0, fat: 100, fibre: 0 }, // ghee or any cooking oil
  sugar: { kcal: 400, protein: 0, carbs: 100, fat: 0, fibre: 0 },
  soyaChunks: { kcal: 345, protein: 52, carbs: 33, fat: 0.5, fibre: 13 }, // dry, typical pack label
} satisfies Record<string, Nutrients & { ifct?: string }>;

export type Ingredient = keyof typeof INGREDIENTS;
export type Recipe = Partial<Record<Ingredient, number>>;

export interface IndianFood {
  id: string;
  name: string;
  /** What one unit is, in weights the reader can check at home. */
  serving: string;
  group: 'Roti and rice' | 'Dal and beans' | 'Breakfast' | 'Dairy, egg and chicken' | 'Extras';
  recipe: Recipe;
}

const TSP = 5; // grams of ghee or oil in a level teaspoon, rounded

export const indianFoods: IndianFood[] = [
  {
    id: 'roti-s',
    name: 'Roti, small',
    serving: '20 g atta, no ghee',
    group: 'Roti and rice',
    recipe: { atta: 20 },
  },
  {
    id: 'roti-m',
    name: 'Roti, medium',
    serving: '30 g atta, no ghee',
    group: 'Roti and rice',
    recipe: { atta: 30 },
  },
  {
    id: 'roti-l',
    name: 'Roti, large',
    serving: '40 g atta, no ghee',
    group: 'Roti and rice',
    recipe: { atta: 40 },
  },
  {
    id: 'paratha',
    name: 'Plain paratha',
    serving: '40 g atta, 2 tsp ghee or oil',
    group: 'Roti and rice',
    recipe: { atta: 40, fatOrOil: 2 * TSP },
  },
  {
    id: 'rice',
    name: 'White rice, 1 katori',
    serving: '45 g raw rice',
    group: 'Roti and rice',
    recipe: { rice: 45 },
  },

  {
    id: 'toor',
    name: 'Toor dal, 1 katori',
    serving: '30 g dry dal, no tadka',
    group: 'Dal and beans',
    recipe: { toorDal: 30 },
  },
  {
    id: 'moong',
    name: 'Moong dal, 1 katori',
    serving: '30 g dry dal, no tadka',
    group: 'Dal and beans',
    recipe: { moongDal: 30 },
  },
  {
    id: 'masoor',
    name: 'Masoor dal, 1 katori',
    serving: '30 g dry dal, no tadka',
    group: 'Dal and beans',
    recipe: { masoorDal: 30 },
  },
  {
    id: 'chana-dal',
    name: 'Chana dal, 1 katori',
    serving: '30 g dry dal, no tadka',
    group: 'Dal and beans',
    recipe: { chanaDal: 30 },
  },
  {
    id: 'urad',
    name: 'Urad dal, 1 katori',
    serving: '30 g dry dal, no tadka',
    group: 'Dal and beans',
    recipe: { uradDal: 30 },
  },
  {
    id: 'rajma',
    name: 'Rajma, 1 katori',
    serving: '40 g dry rajma, 1 tsp oil',
    group: 'Dal and beans',
    recipe: { rajma: 40, fatOrOil: TSP },
  },
  {
    id: 'chana',
    name: 'Kala chana, 1 katori',
    serving: '40 g dry chana, 1 tsp oil',
    group: 'Dal and beans',
    recipe: { kalaChana: 40, fatOrOil: TSP },
  },
  {
    id: 'soya',
    name: 'Soya chunks',
    serving: '30 g dry, no oil',
    group: 'Dal and beans',
    recipe: { soyaChunks: 30 },
  },

  {
    id: 'poha',
    name: 'Poha, 1 plate',
    serving: '60 g dry poha, 2 tsp oil, 15 g peanuts, onion, potato',
    group: 'Breakfast',
    recipe: { poha: 60, fatOrOil: 2 * TSP, peanut: 15, onion: 40, potato: 40 },
  },
  {
    id: 'upma',
    name: 'Upma, 1 plate',
    serving: '50 g suji, 2 tsp oil, onion, peas',
    group: 'Breakfast',
    recipe: { suji: 50, fatOrOil: 2 * TSP, onion: 40, peas: 30 },
  },
  {
    id: 'idli',
    name: 'Idli, 1 piece',
    serving: '12 g rice, 4 g urad dal',
    group: 'Breakfast',
    recipe: { parboiled: 12, uradDal: 4 },
  },
  {
    id: 'dosa',
    name: 'Plain dosa',
    serving: '24 g rice, 8 g urad dal, 1 tsp oil',
    group: 'Breakfast',
    recipe: { parboiled: 24, uradDal: 8, fatOrOil: TSP },
  },
  {
    id: 'besan-chilla',
    name: 'Besan chilla',
    serving: '30 g besan, 1 tsp oil',
    group: 'Breakfast',
    recipe: { chanaDal: 30, fatOrOil: TSP },
  },
  {
    id: 'moong-chilla',
    name: 'Moong dal chilla',
    serving: '30 g dry moong dal, 1 tsp oil',
    group: 'Breakfast',
    recipe: { moongDal: 30, fatOrOil: TSP },
  },

  {
    id: 'paneer',
    name: 'Paneer',
    serving: '50 g, no oil',
    group: 'Dairy, egg and chicken',
    recipe: { paneer: 50 },
  },
  {
    id: 'curd',
    name: 'Curd, 1 katori',
    serving: 'set from 100 g whole cow milk',
    group: 'Dairy, egg and chicken',
    recipe: { cowMilk: 100 },
  },
  {
    id: 'cow-milk',
    name: 'Cow milk, 1 glass',
    serving: '200 g whole milk',
    group: 'Dairy, egg and chicken',
    recipe: { cowMilk: 200 },
  },
  {
    id: 'buffalo-milk',
    name: 'Buffalo milk, 1 glass',
    serving: '200 g whole milk',
    group: 'Dairy, egg and chicken',
    recipe: { buffaloMilk: 200 },
  },
  {
    id: 'egg',
    name: 'Boiled egg',
    serving: '50 g without shell',
    group: 'Dairy, egg and chicken',
    recipe: { egg: 50 },
  },
  {
    id: 'chicken',
    name: 'Chicken breast',
    serving: '100 g raw weight, no oil',
    group: 'Dairy, egg and chicken',
    recipe: { chicken: 100 },
  },

  {
    id: 'fat',
    name: 'Ghee or oil, 1 tsp',
    serving: '5 g',
    group: 'Extras',
    recipe: { fatOrOil: TSP },
  },
  {
    id: 'peanuts',
    name: 'Peanuts, 1 handful',
    serving: '30 g',
    group: 'Extras',
    recipe: { peanut: 30 },
  },
  {
    id: 'almonds',
    name: 'Almonds, 10',
    serving: 'about 12 g',
    group: 'Extras',
    recipe: { almond: 12 },
  },
  {
    id: 'banana',
    name: 'Banana',
    serving: '100 g without peel',
    group: 'Extras',
    recipe: { banana: 100 },
  },
  { id: 'sugar', name: 'Sugar, 1 tsp', serving: '5 g', group: 'Extras', recipe: { sugar: 5 } },
];

/** Adds up a recipe given in grams of each raw ingredient. */
export function nutrientsFor(recipe: Recipe): Nutrients {
  const total: Nutrients = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
  for (const [name, grams] of Object.entries(recipe) as [Ingredient, number][]) {
    const per100 = INGREDIENTS[name];
    for (const key of Object.keys(total) as (keyof Nutrients)[]) {
      total[key] += (per100[key] * grams) / 100;
    }
  }
  return total;
}

export function foodById(id: string): IndianFood {
  const food = indianFoods.find((f) => f.id === id);
  if (!food) throw new Error(`Unknown food: ${id}`);
  return food;
}

export const kcal = (n: number) => `${Math.round(n)}`;
export const grams = (n: number) => `${n.toFixed(1)} g`;
