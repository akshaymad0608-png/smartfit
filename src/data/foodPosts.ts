import type { BlogPost } from '@/types';
import {
  INGREDIENTS,
  foodById,
  grams,
  kcal,
  nutrientsFor,
  type Ingredient,
  type Recipe,
} from './indianFoods';

/**
 * Articles about single Indian foods. Every number is computed from
 * indianFoods.ts, so the text, the tables and the calculator always agree.
 */
const TSP = 5;
const n = nutrientsFor;
const of = (id: string) => n(foodById(id).recipe);
const row = (label: string, r: Recipe) => {
  const v = n(r);
  return [label, kcal(v.kcal), grams(v.protein), grams(v.carbs), grams(v.fibre)];
};
const HEAD = ['Calories (kcal)', 'Protein', 'Carbs', 'Fibre'];

const roti = of('roti-m');
const ghee = n({ fatOrOil: TSP }).kcal;
const rice = of('rice');
const poha = of('poha');
const pohaDry = n({ poha: 60 });
const toor = of('toor');
const masoor = of('masoor');

const dals: [string, Ingredient][] = [
  ['Masoor dal', 'masoorDal'],
  ['Moong dal (yellow)', 'moongDal'],
  ['Urad dal', 'uradDal'],
  ['Whole green moong', 'moong'],
  ['Horse gram (kulthi)', 'horseGram'],
  ['Toor dal (arhar)', 'toorDal'],
  ['Chana dal', 'chanaDal'],
  ['Rajma (red)', 'rajma'],
  ['Kala chana', 'kalaChana'],
];

export const foodPosts: BlogPost[] = [
  {
    id: 'b25',
    title: 'Calories in 1 Roti: Size, Ghee and Protein Chart',
    slug: 'roti-calories-protein',
    excerpt: `One medium roti made from 30 g of atta has about ${kcal(roti.kcal)} calories and ${grams(roti.protein)} of protein. See small, large and ghee roti, and roti vs rice.`,
    date: '2026-12-31',
    readMinutes: 5,
    author: 'Akshay Mahajan',
    category: 'Nutrition',
    tags: ['roti', 'calories', 'indian diet'],
    image: '/images/nutrition/indian-balanced.jpg',
    body: [
      {
        heading: 'How many calories are in 1 roti?',
        paragraphs: [
          `A medium roti made from 30 g of whole wheat atta, with no ghee, has about ${kcal(roti.kcal)} calories, ${grams(roti.protein)} of protein, ${grams(roti.carbs)} of carbs and ${grams(roti.fibre)} of fibre. Two of them come to about ${kcal(roti.kcal * 2)} calories.`,
          'Water adds weight to the dough but no calories, so the only thing that decides the number is how much atta goes in. That is why one website says 70 and another says 120: they are describing different rotis.',
        ],
        table: {
          caption: 'Calories and protein in roti by size',
          head: ['Roti', ...HEAD],
          rows: [
            row('Small, 20 g atta', { atta: 20 }),
            row('Medium, 30 g atta', { atta: 30 }),
            row('Large, 40 g atta', { atta: 40 }),
            row('Medium with 1 tsp ghee', { atta: 30, fatOrOil: TSP }),
            row('Plain paratha, 40 g atta and 2 tsp ghee', { atta: 40, fatOrOil: 2 * TSP }),
          ],
        },
      },
      {
        heading: 'Find the number for your own roti',
        paragraphs: [
          'Weigh the atta before you make the dough, count the rotis you get, and divide. If 300 g of atta makes 10 rotis, each one has 30 g. You only need to do this once, because most people roll the same size every day.',
          `Then multiply: 1 g of atta is about ${(INGREDIENTS.atta.kcal / 100).toFixed(1)} calories. If the pack of atta you buy prints its own numbers, use those, because flours differ a little.`,
        ],
      },
      {
        heading: 'What a teaspoon of ghee adds',
        paragraphs: [
          `One level teaspoon of ghee is about ${kcal(ghee)} calories. Put it on a medium roti and the total goes from ${kcal(roti.kcal)} to ${kcal(roti.kcal + ghee)}. On four rotis a day that is ${kcal(ghee * 4)} extra calories, close to two more rotis.`,
          'Ghee is not a problem in itself. It just needs to be counted. Cooking oil is the same, at about 9 calories per gram. Butter is a little lower because it contains some water.',
        ],
      },
      {
        heading: 'Roti vs rice: which has fewer calories?',
        paragraphs: [
          `Gram for gram of dry grain they are close: atta has about ${INGREDIENTS.atta.kcal} calories per 100 g and white rice about ${INGREDIENTS.rice.kcal}. What differs is the portion. A katori of cooked rice made from 45 g of raw rice has about ${kcal(rice.kcal)} calories, a little more than one and a half medium rotis.`,
          `The bigger gap is fibre. Atta has about ${INGREDIENTS.atta.fibre} g per 100 g against ${INGREDIENTS.rice.fibre} g for milled white rice, and a little more protein too. If you like rice, keep it and measure the katori. Neither one makes you gain weight by itself.`,
        ],
        table: {
          caption: 'Roti and rice compared',
          head: ['Portion', ...HEAD],
          rows: [
            row('2 medium rotis, 60 g atta', { atta: 60 }),
            row('1 katori white rice, 45 g raw', { rice: 45 }),
            row('100 g atta (dry)', { atta: 100 }),
            row('100 g white rice (raw)', { rice: 100 }),
          ],
        },
      },
      {
        heading: 'How many rotis should you eat?',
        paragraphs: [
          'There is no fixed number. Work out your daily calories first, fill the protein part of the meal with dal, paneer, curd, egg or chicken, and let roti fill what is left. For someone eating 1,600 calories that may be four or five medium rotis in a day. For someone eating 2,500 it can be more.',
          'If you have diabetes or another condition, the amount of carbohydrate per meal matters as well, so follow the plan from your doctor or dietitian.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many calories are in 2 rotis?',
        answer: `About ${kcal(roti.kcal * 2)} calories for two medium rotis made from 30 g of atta each, without ghee. With a teaspoon of ghee on each it is about ${kcal((roti.kcal + ghee) * 2)}.`,
      },
      {
        question: 'How much protein is in 1 roti?',
        answer: `About ${grams(roti.protein)} in a medium roti made from 30 g of atta. Four rotis give about ${grams(roti.protein * 4)}, which is useful but not enough on its own.`,
      },
      {
        question: 'Does cooking a roti on the flame change its calories?',
        answer:
          'No. Puffing a roti on the flame removes water, which makes it lighter, but the atta and its calories stay the same. Only added ghee, oil or butter raises the number.',
      },
    ],
  },
  {
    id: 'b26',
    title: 'Dal Protein Chart: Per 100 g and Per Katori',
    slug: 'dal-protein-per-katori',
    excerpt: `How much protein is in 1 katori of dal: about ${toor.protein.toFixed(1)} to ${masoor.protein.toFixed(1)} g. Compare toor, moong, masoor, chana and urad dal, with calories and fibre for each.`,
    date: '2026-12-31',
    readMinutes: 5,
    author: 'Akshay Mahajan',
    category: 'Nutrition',
    tags: ['dal', 'protein', 'indian diet'],
    image: '/images/nutrition/indian-balanced.jpg',
    body: [
      {
        heading: 'How much protein is in 1 katori of dal?',
        paragraphs: [
          `A katori of home-style dal made from 30 g of dry dal has about ${grams(toor.protein)} to ${grams(masoor.protein)} of protein and roughly ${kcal(toor.kcal)} calories before tadka. A teaspoon of ghee or oil in the tadka adds about ${kcal(ghee)} calories and no protein.`,
          'The katori itself tells you very little. A thin restaurant dal and a thick home dal can fill the same bowl with half or double the lentils. What counts is the dry weight that went into the pot, divided by the number of people who ate it.',
        ],
        table: {
          caption: 'Protein in 1 katori, made from 30 g of dry dal, no tadka',
          head: ['Dal', ...HEAD],
          rows: dals.map(([label, k]) => row(label, { [k]: 30 })),
        },
      },
      {
        heading: 'Which dal has the highest protein?',
        paragraphs: [
          `Among everyday dals, masoor is first with about ${INGREDIENTS.masoorDal.protein} g per 100 g dry, then moong at ${INGREDIENTS.moongDal.protein} g and urad at ${INGREDIENTS.uradDal.protein} g. Toor and chana dal are close behind at about ${INGREDIENTS.toorDal.protein} g.`,
          `In a real bowl the difference between first and last of these is less than 1 g, so pick the one you like and will eat every day. Whole soya bean is far higher, at about ${INGREDIENTS.soyaBean.protein} g per 100 g, but it is cooked and eaten differently.`,
        ],
        table: {
          caption: 'Protein per 100 g of dry dal',
          head: ['Dal', ...HEAD],
          rows: dals.map(([label, k]) => row(label, { [k]: 100 })),
        },
      },
      {
        heading: 'Dry weight, cooked weight: why charts disagree',
        paragraphs: [
          'Dal soaks up water as it cooks. 30 g of dry dal can become 100 g, 150 g or 200 g of finished dal, and the protein in the pot does not change. A chart that says 22 g is talking about dry dal. A chart that says 5 to 8 g is talking about the cooked dish. Both can be right.',
          'To know your own number, weigh the dry dal once. If 120 g goes into the cooker for four people, each person gets 30 g, which is the row in the first table.',
        ],
      },
      {
        heading: 'How to get more protein from dal',
        paragraphs: [
          `Use less water, or take a second katori before the rice. Going from 30 g to 50 g of dry dal per person takes masoor from ${grams(masoor.protein)} to ${grams(n({ masoorDal: 50 }).protein)}.`,
          `Eat it with something that adds its own protein. One katori of toor dal, two medium rotis and a katori of curd come to about ${grams(toor.protein + 2 * roti.protein + of('curd').protein)}. Adding 50 g of paneer brings it to about ${grams(toor.protein + 2 * roti.protein + of('curd').protein + of('paneer').protein)}.`,
          'Dal and grains also complement each other. Dal is lower in one group of amino acids and wheat and rice are lower in another, so dal with roti or rice across the day covers both.',
        ],
      },
      {
        heading: 'Is dal enough for your daily protein?',
        paragraphs: [
          `On its own, usually not. The Indian recommended intake for a healthy adult is 0.83 g per kg of body weight, which is about 54 g for someone who weighs 65 kg. That would take eight katoris of toor dal. Dal does its share, and milk, curd, paneer, soya, eggs or chicken do the rest.`,
          'If you have kidney disease or have been told to limit protein or potassium, ask your doctor before increasing dal or beans.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many calories are in 1 bowl of dal?',
        answer: `About ${kcal(toor.kcal)} calories for a katori made from 30 g of dry toor dal, without tadka. Each teaspoon of ghee or oil adds about ${kcal(ghee)}.`,
      },
      {
        question: 'Which dal is best for weight loss?',
        answer: `All common dals have similar calories, about ${INGREDIENTS.masoorDal.kcal} to ${INGREDIENTS.toorDal.kcal} per 100 g dry. Chana dal has the most fibre of the split dals, about ${INGREDIENTS.chanaDal.fibre} g per 100 g, which can help you feel full. How much ghee goes into the tadka matters more than which dal you choose.`,
      },
      {
        question: 'Is moong dal or toor dal higher in protein?',
        answer: `Moong dal, slightly: about ${INGREDIENTS.moongDal.protein} g against ${INGREDIENTS.toorDal.protein} g per 100 g dry. In one katori that is a difference of less than 1 g.`,
      },
    ],
  },
  {
    id: 'b27',
    title: 'Poha Calories: 1 Plate, Protein and Oil Explained',
    slug: 'poha-calories-protein',
    excerpt: `A home plate of poha with peanuts, potato and 2 tsp oil has about ${kcal(poha.kcal)} calories and ${grams(poha.protein)} of protein. See lighter versions and how to add protein.`,
    date: '2026-12-31',
    readMinutes: 5,
    author: 'Akshay Mahajan',
    category: 'Nutrition',
    tags: ['poha', 'breakfast', 'calories'],
    image: '/images/nutrition/indian-balanced.jpg',
    body: [
      {
        heading: 'How many calories are in 1 plate of poha?',
        paragraphs: [
          `A home plate made from 60 g of dry poha, two teaspoons of oil, 15 g of peanuts and some onion and potato has about ${kcal(poha.kcal)} calories and ${grams(poha.protein)} of protein.`,
          `The poha itself is only about ${kcal(pohaDry.kcal)} of those calories. Oil and peanuts bring most of the rest, so the same plate can be much lighter or much heavier depending on who cooks it.`,
        ],
        table: {
          caption: 'Calories in poha by recipe, all from 60 g of dry poha',
          head: ['Plate', ...HEAD],
          rows: [
            row('Onion, 1 tsp oil', { poha: 60, fatOrOil: TSP, onion: 40 }),
            row('Onion and peas, 1 tsp oil', { poha: 60, fatOrOil: TSP, onion: 40, peas: 40 }),
            row('Onion, potato, peanuts, 2 tsp oil', foodById('poha').recipe),
            row('Same, with 4 tsp oil', { ...foodById('poha').recipe, fatOrOil: 4 * TSP }),
          ],
        },
      },
      {
        heading: 'Where the calories come from',
        paragraphs: [
          `Dry poha has about ${INGREDIENTS.poha.kcal} calories per 100 g, almost the same as raw rice, because it is flattened rice. Rinsing it adds water and no calories, so weigh it dry.`,
          `Each teaspoon of oil is about ${kcal(ghee)} calories. A 15 g spoon of peanuts is about ${kcal(n({ peanut: 15 }).kcal)} calories and ${grams(n({ peanut: 15 }).protein)} of protein. A fistful of sev on top is fried and adds more, so check the pack for its number.`,
        ],
      },
      {
        heading: 'Is poha good for weight loss?',
        paragraphs: [
          `It can be, if the portion and the oil are measured. The weak point is protein: a plain plate has only ${grams(n({ poha: 60, fatOrOil: TSP, onion: 40 }).protein)}, so it may not keep you full until lunch.`,
          'Keep the poha at 50 to 60 g dry, use one teaspoon of oil in a non-stick pan, add peas and other vegetables for volume, and put a protein food next to it.',
        ],
      },
      {
        heading: 'How to make poha higher in protein',
        paragraphs: [
          'Add one of these to the light plate with onion and one teaspoon of oil. The first row is that plate by itself.',
        ],
        table: {
          caption: 'Light poha with a protein side',
          head: ['Breakfast', ...HEAD],
          rows: (
            [
              ['Light poha only', {}],
              ['With 1 katori curd', { cowMilk: 100 }],
              ['With 1 glass cow milk', { cowMilk: 200 }],
              ['With 2 boiled eggs', { egg: 100 }],
              ['With 50 g paneer mixed in', { paneer: 50 }],
              ['With 20 g dry soya chunks mixed in', { soyaChunks: 20 }],
            ] as [string, Recipe][]
          ).map(([label, extra]) => row(label, { poha: 60, fatOrOil: TSP, onion: 40, ...extra })),
        },
      },
      {
        heading: 'Poha, upma, idli or dosa?',
        paragraphs: [
          'Moong dal chilla is the clear winner for protein, because it is made from dal instead of rice or suji. Idli has the fewest calories because it is steamed without oil. Gram for gram, suji has more protein and fibre than poha. All of them get better with curd, sambar made with enough dal, eggs or paneer.',
        ],
        table: {
          caption: 'Common Indian breakfasts compared',
          head: ['Breakfast', ...HEAD],
          rows: [
            row('Poha, 1 plate (2 tsp oil, peanuts)', foodById('poha').recipe),
            row('Upma, 1 plate (2 tsp oil)', foodById('upma').recipe),
            row('3 idlis, no sambar', { parboiled: 36, uradDal: 12 }),
            row('2 plain dosas, 2 tsp oil', { parboiled: 48, uradDal: 16, fatOrOil: 2 * TSP }),
            row('2 moong dal chillas, 2 tsp oil', { moongDal: 60, fatOrOil: 2 * TSP }),
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'How much protein is in 1 plate of poha?',
        answer: `About ${grams(poha.protein)} with potato and 15 g of peanuts, and only ${grams(n({ poha: 60, fatOrOil: TSP, onion: 40 }).protein)} in a light plate with just onion. Add curd, eggs, paneer or soya chunks to raise it.`,
      },
      {
        question: 'Is poha better than rice?',
        answer: `They are nearly the same food. Poha is flattened rice, with about ${INGREDIENTS.poha.kcal} calories and ${INGREDIENTS.poha.protein} g of protein per 100 g dry, against ${INGREDIENTS.rice.kcal} and ${INGREDIENTS.rice.protein} g for raw white rice.`,
      },
      {
        question: 'How many calories are in 100 g of poha?',
        answer: `About ${INGREDIENTS.poha.kcal} calories for 100 g of dry poha. 100 g of cooked poha has much less, because it includes water, and the exact number depends on the oil and peanuts in it.`,
      },
    ],
  },
];
