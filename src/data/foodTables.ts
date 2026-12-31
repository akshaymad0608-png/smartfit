import {
  INGREDIENTS,
  foodById,
  grams,
  kcal,
  nutrientsFor,
  type Ingredient,
  type Recipe,
} from './indianFoods';

/** Tables shared by several articles, computed from indianFoods.ts. */
const serving = (label: string, amount: string, recipe: Recipe) => {
  const v = nutrientsFor(recipe);
  return [label, amount, kcal(v.kcal), grams(v.protein)];
};
const servingOf = (id: string, label: string) =>
  serving(label, foodById(id).serving, foodById(id).recipe);
const SERVING_HEAD = ['Food', 'Serving', 'Calories (kcal)', 'Protein'];

export const vegProteinTable = {
  caption: 'Protein in Indian vegetarian foods per serving',
  head: SERVING_HEAD,
  rows: [
    servingOf('soya', 'Soya chunks'),
    serving('Paneer', '100 g', { paneer: 100 }),
    servingOf('moong-chilla', 'Moong dal chilla, 1'),
    servingOf('rajma', 'Rajma, 1 katori'),
    servingOf('chana', 'Kala chana, 1 katori'),
    servingOf('masoor', 'Masoor dal, 1 katori'),
    servingOf('toor', 'Toor dal, 1 katori'),
    servingOf('buffalo-milk', 'Buffalo milk, 1 glass'),
    servingOf('cow-milk', 'Cow milk, 1 glass'),
    servingOf('peanuts', 'Peanuts, 1 handful'),
    servingOf('curd', 'Curd, 1 katori'),
    servingOf('roti-m', 'Roti, 1 medium'),
  ],
};

export const servingProteinTable = {
  caption: 'Protein per serving, including egg and chicken',
  head: SERVING_HEAD,
  rows: [
    servingOf('chicken', 'Chicken breast'),
    serving('Eggs, 2 boiled', '100 g without shell', { egg: 100 }),
    ...vegProteinTable.rows,
  ],
};

const RAW: [string, Ingredient][] = [
  ['Soya chunks (dry, pack label)', 'soyaChunks'],
  ['Masoor dal', 'masoorDal'],
  ['Moong dal', 'moongDal'],
  ['Peanuts', 'peanut'],
  ['Urad dal', 'uradDal'],
  ['Toor dal', 'toorDal'],
  ['Chana dal (and besan)', 'chanaDal'],
  ['Rajma', 'rajma'],
  ['Paneer', 'paneer'],
  ['Kala chana', 'kalaChana'],
  ['Almonds', 'almond'],
  ['Suji', 'suji'],
  ['Wheat atta', 'atta'],
  ['White rice', 'rice'],
  ['Poha', 'poha'],
  ['Cow milk', 'cowMilk'],
];

export const rawProteinTable = {
  caption: 'Protein per 100 g, raw or dry weight',
  head: ['Food', 'Calories (kcal)', 'Protein', 'Fibre'],
  rows: RAW.map(([label, k]) => {
    const v = INGREDIENTS[k];
    return [label, kcal(v.kcal), grams(v.protein), grams(v.fibre)];
  }),
};

const DAY: [string, string, Recipe][] = [
  ['Breakfast', '2 moong dal chillas, 1 katori curd', { moongDal: 60, fatOrOil: 10, cowMilk: 100 }],
  [
    'Lunch',
    '2 rotis, 1 katori toor dal, 100 g paneer, 1 tsp oil',
    { atta: 60, toorDal: 30, paneer: 100, fatOrOil: 5 },
  ],
  ['Evening', '1 glass cow milk, 1 handful peanuts', { cowMilk: 200, peanut: 30 }],
  [
    'Dinner',
    '2 rotis, 1 katori rajma, 1 katori curd',
    { atta: 60, rajma: 40, fatOrOil: 5, cowMilk: 100 },
  ],
];

export const vegDayTable = {
  caption: 'A vegetarian day, without counting vegetables',
  head: ['Meal', 'What to eat', 'Calories (kcal)', 'Protein'],
  rows: [
    ...DAY.map(([m, what, r]) => serving(m, what, r)),
    serving(
      'Total',
      '',
      DAY.reduce<Recipe>((sum, [, , r]) => {
        for (const [k, g] of Object.entries(r) as [Ingredient, number][])
          sum[k] = (sum[k] ?? 0) + g;
        return sum;
      }, {}),
    ),
  ],
};
