import type { BlogPost } from '@/types';

/** Sources and onward links for articles, keyed by slug. */
export interface Source {
  label: string;
  url: string;
}
export interface RelatedLink {
  to: string;
  label: string;
}

const S = {
  ifct: {
    label: 'ICMR-NIN: Indian Food Composition Tables 2017',
    url: 'https://nin.res.in/ebooks/IFCT2017.pdf',
  },
  rda: {
    label: 'ICMR-NIN: Nutrient Requirements for Indians, 2020 (brief note)',
    url: 'https://www.nin.res.in/rdabook/brief_note.pdf',
  },
  dgi: {
    label: 'ICMR-NIN: Dietary Guidelines for Indians, 2024',
    url: 'https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI24thJune2024fin.pdf',
  },
  morton: {
    label: 'Morton et al., 2018: protein intake and gains from resistance training',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28698222/',
  },
  issn: {
    label: 'Jäger et al., 2017: ISSN position stand on protein and exercise',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28642676/',
  },
  creatine: {
    label: 'Kreider et al., 2017: ISSN position stand on creatine',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28615996/',
  },
  mifflin: {
    label: 'Mifflin et al., 1990: equation for resting energy expenditure',
    url: 'https://pubmed.ncbi.nlm.nih.gov/2305711/',
  },
  misra: {
    label: 'Misra et al., 2009: consensus statement on obesity in Asian Indians',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19582986/',
  },
  whoBmi: {
    label: 'WHO expert consultation, 2004: BMI for Asian populations',
    url: 'https://pubmed.ncbi.nlm.nih.gov/14726171/',
  },
  whoActivity: {
    label: 'WHO, 2020: guidelines on physical activity and sedentary behaviour',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7719906/',
  },
  fasting: {
    label: 'Network meta-analysis of intermittent fasting trials',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12175170/',
  },
  hiit: {
    label: 'Meta-analysis, 2017: HIIT and moderate training for body composition',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28401638/',
  },
  interval: {
    label: 'Viana et al., 2019: interval training and fat loss',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30765340/',
  },
} satisfies Record<string, Source>;

/** Also used by the calculator pages. */
export const SOURCES = S;

const L = {
  food: { to: '/calculators/indian-food', label: 'Indian food calorie calculator' },
  protein: { to: '/calculators/protein', label: 'Protein calculator' },
  calorie: { to: '/calculators/calorie', label: 'Daily calorie calculator' },
  tdee: { to: '/calculators/tdee', label: 'TDEE calculator' },
  bodyFat: { to: '/calculators/body-fat', label: 'Body fat calculator' },
  bmiIndia: { to: '/calculators/bmi', label: 'BMI calculator with Indian cut-offs' },
  roti: { to: '/blog/roti-calories-protein', label: 'Calories in 1 roti' },
  dal: { to: '/blog/dal-protein-per-katori', label: 'Dal protein chart' },
  poha: { to: '/blog/poha-calories-protein', label: 'Poha calories per plate' },
  chart: { to: '/blog/protein-in-indian-foods', label: 'Protein in Indian foods' },
  perDay: { to: '/blog/how-much-protein-per-day-india', label: 'How much protein per day' },
  vegGain: { to: '/blog/indian-veg-diet-plan-muscle-gain', label: 'Veg diet plan for muscle gain' },
  loss: { to: '/blog/indian-diet-plan-for-weight-loss', label: 'Indian diet plan for weight loss' },
  plan1500: { to: '/blog/1500-calorie-indian-diet-plan', label: '1500 calorie Indian diet plan' },
  breakfast: { to: '/blog/high-protein-indian-breakfast', label: 'High-protein Indian breakfasts' },
  hostel: { to: '/blog/high-protein-diet-hostel-budget-india', label: 'High-protein hostel diet' },
  plateau: {
    to: '/blog/weight-loss-plateau-why-scale-stops-moving-what-to-do',
    label: 'Weight-loss plateau: what to do',
  },
  overload: { to: '/blog/progressive-overload-guide', label: 'Progressive overload guide' },
  fullBody: { to: '/blog/full-body-workout-3-days-beginners', label: '3-day full-body plan' },
  home: { to: '/blog/home-workout-no-equipment-beginners', label: 'Home workout, no equipment' },
  split: {
    to: '/blog/push-pull-legs-vs-full-body-vs-upper-lower-which-split',
    label: 'Which workout split to choose',
  },
  doms: {
    to: '/blog/muscle-soreness-doms-why-it-happens-what-helps',
    label: 'Muscle soreness: what helps',
  },
  sleep: { to: '/blog/sleep-fitness-tool', label: 'Sleep and recovery' },
  running: {
    to: '/blog/beginner-running-plan-6-week-walk-run-india',
    label: '6-week walk-run plan',
  },
  hiit: { to: '/blog/hiit-vs-steady-state', label: 'HIIT vs steady-state cardio' },
  gym: {
    to: '/blog/home-gym-india-what-to-buy-first-budget',
    label: 'Home gym: what to buy first',
  },
  powder: {
    to: '/blog/protein-powder-india-do-you-need-it-how-to-choose',
    label: 'Do you need protein powder?',
  },
  programs: { to: '/programs', label: 'Free training programs' },
  exercises: { to: '/exercises', label: 'Exercises by muscle group' },
  yoga: { to: '/yoga-course', label: 'Free beginner yoga course' },
} satisfies Record<string, RelatedLink>;

export const blogMeta: Record<string, { sources?: Source[]; related: RelatedLink[] }> = {
  'roti-calories-protein': {
    sources: [S.ifct],
    related: [L.food, L.dal, L.poha, L.plan1500, L.calorie],
  },
  'dal-protein-per-katori': {
    sources: [S.ifct, S.rda],
    related: [L.food, L.roti, L.chart, L.perDay, L.protein],
  },
  'poha-calories-protein': {
    sources: [S.ifct],
    related: [L.food, L.breakfast, L.roti, L.dal, L.calorie],
  },
  'protein-in-indian-foods': {
    sources: [S.ifct],
    related: [L.food, L.dal, L.perDay, L.protein, L.vegGain],
  },
  'how-much-protein-per-day-india': {
    sources: [S.rda, S.morton, S.issn, S.ifct],
    related: [L.protein, L.chart, L.dal, L.food, L.powder],
  },
  'indian-veg-diet-plan-muscle-gain': {
    sources: [S.morton, S.issn, S.ifct],
    related: [L.food, L.chart, L.hostel, L.tdee, L.programs],
  },
  'high-protein-indian-breakfast': {
    sources: [S.ifct],
    related: [L.poha, L.food, L.chart, L.protein],
  },
  'indian-diet-plan-for-weight-loss': {
    sources: [S.mifflin, S.issn, S.dgi],
    related: [L.plan1500, L.food, L.roti, L.calorie, L.plateau],
  },
  '1500-calorie-indian-diet-plan': {
    sources: [S.ifct, S.issn],
    related: [L.food, L.roti, L.dal, L.calorie, L.loss],
  },
  'high-protein-diet-hostel-budget-india': {
    sources: [S.morton, S.ifct],
    related: [L.food, L.dal, L.chart, L.protein, L.fullBody],
  },
  'bmi-vs-body-fat-for-indians': {
    sources: [S.misra, S.whoBmi],
    related: [L.bmiIndia, L.bodyFat, L.loss],
  },
  'calories-you-need': { sources: [S.mifflin], related: [L.tdee, L.calorie, L.food, L.plateau] },
  'protein-powder-india-do-you-need-it-how-to-choose': {
    sources: [S.issn, S.dgi],
    related: [L.protein, L.perDay, L.chart, L.food],
  },
  'creatine-for-beginners-india-what-it-does-who-should-skip': {
    sources: [S.creatine],
    related: [L.powder, L.perDay, L.overload, L.fullBody],
  },
  'intermittent-fasting-india-what-evidence-says-who-should-avoid': {
    sources: [S.fasting],
    related: [L.loss, L.plan1500, L.calorie, L.plateau],
  },
  'weight-loss-plateau-why-scale-stops-moving-what-to-do': {
    sources: [S.mifflin, S.issn],
    related: [L.calorie, L.food, L.loss, L.fullBody],
  },
  'hiit-vs-steady-state': {
    sources: [S.hiit, S.interval, S.whoActivity],
    related: [L.running, L.home, L.loss, L.programs],
  },
  'beginner-running-plan-6-week-walk-run-india': {
    sources: [S.whoActivity],
    related: [L.hiit, L.doms, L.home, L.calorie],
  },
  'home-workout-no-equipment-beginners': {
    sources: [S.whoActivity],
    related: [L.gym, L.overload, L.exercises, L.programs],
  },
  'full-body-workout-3-days-beginners': {
    sources: [S.whoActivity],
    related: [L.split, L.overload, L.exercises, L.perDay],
  },
  'progressive-overload-guide': { related: [L.fullBody, L.split, L.exercises, L.programs] },
  'push-pull-legs-vs-full-body-vs-upper-lower-which-split': {
    related: [L.fullBody, L.overload, L.exercises, L.programs],
  },
  'muscle-soreness-doms-why-it-happens-what-helps': {
    related: [L.sleep, L.overload, L.fullBody, L.yoga],
  },
  'sleep-fitness-tool': { related: [L.doms, L.overload, L.perDay, L.yoga] },
  'mobility-desk-posture': { related: [L.yoga, L.home, L.exercises] },
  'home-gym-india-what-to-buy-first-budget': {
    related: [L.home, L.fullBody, L.exercises, L.programs],
  },
};

/** Shown under every article. Same wording as the calculator pages. */
export const HEALTH_NOTE =
  'Written by Akshay Mahajan, a software developer, not a doctor or dietitian. This is general information for healthy adults, not medical advice. See a doctor or registered dietitian for personal medical or diet decisions.';

export const IFCT_NOTE =
  'Food values are for raw ingredients per 100 g, multiplied by the weight used. Cooking fat is counted at 9 calories per gram, sugar at 4, and soya chunks use a typical pack label.';

/** Date to show and publish as "last changed". */
export const lastChanged = (post: BlogPost) => post.updated ?? post.date;
