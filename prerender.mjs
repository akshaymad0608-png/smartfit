/**
 * Post-build prerender: writes a static HTML file per route with correct
 * <title>, description, canonical, Open Graph tags and a crawlable
 * <h1> + intro baked in.
 *
 * Why this exists: every route was serving the identical 5 KB SPA shell with
 * zero <h1> and zero body text, so Google could not tell the pages apart —
 * /disclaimer and /contact were outranking the homepage. React still hydrates
 * and replaces #prerender-seo on mount, so nothing changes for real users.
 *
 * Output convention is dist/<route>/index.html. Vercel checks the filesystem
 * before applying the SPA rewrite in vercel.json, so these files win.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { build } from 'esbuild';

const DIST = 'dist';
const SITE = 'https://fitsmart.space';

/**
 * Titles lead with what people actually search for, not the brand. The domain
 * collides with "Smart Fit" (the Latin-American gym chain), which sends
 * location-intent traffic we can never convert — leading non-branded is the
 * only way out of that.
 */
const ROUTES = [
  {
    path: '/',
    title: 'Free Fitness Calculators, Workouts & Nutrition — FitSmart',
    keywords: 'free fitness calculators, BMI calculator, TDEE calculator, workout plans, macro calculator, nutrition guide, FitSmart, BMR calculator, body fat calculator',
    description:
      'Free health calculators (BMI, BMR, TDEE, macros), structured workout plans and evidence-based nutrition guides — no sign-up, works on any device.',
    h1: 'Free Fitness Calculators, Workout Plans & Nutrition Guides',
    intro:
      'FitSmart brings together the tools people actually need to train well: precise health calculators for BMI, BMR, TDEE and macros, structured workout plans for every level, evidence-based nutrition guidance, and an AI coach that ties it together. Everything is free and runs in your browser.',
    sections: [
      { h2: 'Health calculators', points: [
        'BMI — body mass index against standard weight ranges',
        'BMR — resting calorie burn, the baseline before activity',
        'TDEE — total daily calories burned including activity level, with a calorie target for your goal',
        'Body fat % — the US Navy tape-measurement method',
        'Lean body mass and ideal weight for your height',
        'Daily protein target and a full macro split (protein, carbs, fat)',
        'Daily water intake based on your weight and activity level',
      ] },
      { h2: 'Training & nutrition', points: [
        'Structured workout plans for beginner through advanced',
        'Evidence-based nutrition guides, not fad-diet advice',
        'A plan generator that builds a workout, meal day or weekly schedule from your goal',
      ] },
      { h2: 'Training programs', points: [
        '30-Day Kickstart Challenge — build the training habit',
        'Lean & Strong — fat loss combined with muscle gain',
        'Hypertrophy Builder — structured muscle-gain program',
        'Home Shred — a fat-loss program with no gym equipment',
      ] },
    ],
  },
  {
    path: '/calculators',
    title: 'BMI, BMR, TDEE and Macro Calculators — Free | FitSmart',
    keywords: 'BMI calculator, BMR calculator, TDEE calculator, macro calculator, body fat calculator, ideal weight calculator, free health calculators',
    description:
      'Calculate your BMI, BMR, TDEE, daily calories and macro split for cutting, maintenance or bulking. Free, accurate and instant — no sign-up needed.',
    h1: 'Free Health & Fitness Calculators',
    intro:
      'Work out the numbers your training depends on: BMI, basal metabolic rate, total daily energy expenditure, your calorie target for cutting or bulking, and the macro split to hit it. Each calculator explains what the result means and what to do next, so the number is actually useful.',
    links: [
      { href: '/calculators/bmi', label: 'BMI Calculator' },
      { href: '/calculators/bmr', label: 'BMR Calculator' },
      { href: '/calculators/tdee', label: 'TDEE Calculator' },
      { href: '/calculators/body-fat', label: 'Body Fat % Calculator' },
      { href: '/calculators/ideal-weight', label: 'Ideal Weight Calculator' },
      { href: '/calculators/macros', label: 'Macro Calculator' },
      { href: '/calculators/protein', label: 'Protein Calculator' },
      { href: '/calculators/calorie', label: 'Calorie Calculator' },
      { href: '/calculators/water-intake', label: 'Water Intake Calculator' },
      { href: '/calculators/indian-food', label: 'Indian Food Calorie Calculator' },
    ],
    faq: [
      { question: 'What is the difference between BMR and TDEE?', answer: 'BMR is the calories your body burns at complete rest. TDEE is BMR multiplied by an activity factor, so it estimates what you burn in a normal day including training. TDEE is the number to build a calorie target on.' },
      { question: 'Which formula do the FitSmart calculators use?', answer: 'BMR uses the Mifflin-St Jeor equation, body fat uses the U.S. Navy circumference method, and ideal weight uses the Devine formula. They give reliable estimates, not a medical assessment.' },
      { question: 'How do I use these numbers to lose fat or gain muscle?', answer: 'Calculate your TDEE first. For fat loss, eat a modest amount below it; for muscle gain, a modest amount above it. Then use the macro calculator to split that calorie target into protein, carbs and fats.' },
      { question: 'Is BMI accurate for people who lift weights?', answer: 'Not always. BMI uses only height and weight, so a muscular person can read as overweight. Body fat percentage is a more useful measure for active people.' },
      { question: 'Do the calculators store or upload my data?', answer: 'No. All calculations run in your browser and nothing is uploaded.' },
    ],
  },
  {
    path: '/calculators/bmi',
    title: 'BMI Calculator — Body Mass Index for Men & Women — FitSmart',
    keywords: 'BMI calculator, body mass index calculator, BMI for men, BMI for women, BMI calculator India, healthy BMI range, free BMI calculator',
    description:
      'Free BMI calculator. Enter height and weight to get your body mass index, the category it falls in, and what the number does and does not tell you.',
    h1: 'BMI Calculator',
    intro:
      'Body mass index compares your weight to your height. It is a screening number, not a diagnosis — useful for spotting a trend across a population, blunt for any single person. Enter your height and weight below to get your BMI, the category it falls in, and what the number actually means for your health.',
    sections: [
      { h2: 'BMI categories', points: [
        'Underweight: below 18.5',
        'Normal weight: 18.5 to 24.9',
        'Overweight: 25.0 to 29.9',
        'Obese class I: 30.0 to 34.9',
        'Obese class II: 35.0 to 39.9',
        'Obese class III: 40.0 and above',
      ] },
      { h2: 'Indian and Asian BMI cut-offs', points: [
        'Healthy weight: 18.5 to 22.9',
        'Overweight: 23.0 to 24.9',
        'Obese: 25.0 and above',
        'South Asians carry more body fat and more metabolic risk at the same BMI, so Indian guidance uses lower thresholds than the international bands',
      ] },
      { h2: 'Limitations of BMI', points: [
        'Does not distinguish between fat mass and muscle mass',
        'Athletes and bodybuilders often register as overweight or obese despite low body fat',
        'May underestimate body fat in older adults who have lost muscle',
        'Does not account for where fat is stored on the body (visceral vs subcutaneous)',
      ] },
    ],
    faq: [
      { question: 'What is a healthy BMI?', answer: 'A healthy BMI is between 18.5 and 24.9. Below 18.5 is considered underweight; 25 to 29.9 is overweight; 30 and above is classified as obese. These thresholds are the same for men and women.' },
      { question: 'Is BMI accurate for athletes?', answer: 'No. BMI does not account for body composition. Athletes with high muscle mass often register as overweight or obese despite having low body fat. Body fat percentage is a more useful measure for active people.' },
      { question: 'What is the difference between BMI and body fat percentage?', answer: 'BMI is calculated from height and weight alone and gives no information about body composition. Body fat percentage measures how much of your weight is fat versus muscle, bone and water — a much more actionable number for fitness goals.' },
      { question: 'How often should I check my BMI?', answer: 'Once a month is enough. BMI changes slowly, and checking more frequently creates noise rather than useful signal. Track the trend over several months rather than reacting to any single reading.' },
    ],
  },
  {
    path: '/calculators/bmr',
    title: 'BMR Calculator — Basal Metabolic Rate in Calories — FitSmart',
    keywords: 'BMR calculator, basal metabolic rate calculator, resting calorie calculator, Mifflin St Jeor calculator, calorie calculator, BMR formula',
    description:
      'Free BMR calculator using the Mifflin-St Jeor equation. Find the calories your body burns at complete rest, before any activity is added.',
    h1: 'BMR Calculator',
    intro:
      'Basal metabolic rate is what you burn doing nothing at all — breathing, circulation, keeping warm. It is the floor under every calorie target, and eating below it for long is how people stall. This calculator uses the Mifflin-St Jeor equation, the most accurate formula validated for modern populations.',
    sections: [
      { h2: 'How BMR is calculated', points: [
        'Men: BMR = (10 x weight in kg) + (6.25 x height in cm) - (5 x age) + 5',
        'Women: BMR = (10 x weight in kg) + (6.25 x height in cm) - (5 x age) - 161',
        'The Mifflin-St Jeor equation is more accurate than the older Harris-Benedict formula',
        'BMR accounts for sex, age, height and weight — not activity level',
      ] },
      { h2: 'What to do with your BMR', points: [
        'Multiply by an activity factor to get your TDEE (total daily energy expenditure)',
        'Your TDEE is the starting point for setting a calorie target',
        'A 500 calorie daily deficit below TDEE produces roughly 0.5 kg of fat loss per week',
        'Never eat significantly below your BMR long-term — it triggers muscle loss and metabolic adaptation',
      ] },
    ],
    faq: [
      { question: 'What is BMR?', answer: 'BMR (basal metabolic rate) is the number of calories your body burns at complete rest — just to maintain basic functions like breathing, circulation and keeping your organs running. It accounts for the largest share of your total daily calorie burn.' },
      { question: 'What is the difference between BMR and TDEE?', answer: 'BMR is your resting calorie burn only. TDEE (total daily energy expenditure) adds your activity level on top — exercise, walking, work and even fidgeting. TDEE is always higher than BMR and is the number you build your calorie target around.' },
      { question: 'Which BMR formula is most accurate?', answer: 'The Mifflin-St Jeor equation (1990) is the most accurate for most people and is what this calculator uses. The older Harris-Benedict formula tends to overestimate by around 5%. Neither is perfectly precise — treat the result as a starting estimate and adjust based on real-world results.' },
      { question: 'Does BMR change as you lose weight?', answer: 'Yes. BMR falls as you lose weight because there is less body mass to maintain. This is why calorie targets should be recalculated every 4 to 6 weeks during a fat-loss phase, and why very aggressive deficits slow down over time.' },
    ],
  },
  {
    path: '/calculators/tdee',
    title: 'TDEE Calculator — Daily Calories You Actually Burn',
    keywords: 'TDEE calculator, total daily energy expenditure calculator, daily calorie calculator, calorie deficit calculator, calorie needs, how many calories to eat',
    description:
      'Free TDEE calculator. Combine your BMR with your activity level to find total daily energy expenditure, then set a target for cutting or bulking.',
    h1: 'TDEE Calculator',
    intro:
      'Total daily energy expenditure is everything you burn in a day — resting metabolism plus training, walking, fidgeting and digesting. It is the number every calorie target should be built from. Eat below your TDEE to lose fat; above it to gain muscle.',
    sections: [
      { h2: 'Activity multipliers', points: [
        'Sedentary (desk job, little exercise): BMR x 1.2',
        'Lightly active (exercise 1-3 days/week): BMR x 1.375',
        'Moderately active (exercise 3-5 days/week): BMR x 1.55',
        'Very active (hard exercise 6-7 days/week): BMR x 1.725',
        'Extra active (physical job + daily training): BMR x 1.9',
      ] },
      { h2: 'How to use your TDEE', points: [
        'Fat loss: eat 300-500 calories below your TDEE per day',
        'Muscle gain: eat 200-300 calories above your TDEE per day',
        'Maintenance: eat at your TDEE',
        'Recalculate every 4-6 weeks as your weight changes',
      ] },
    ],
    faq: [
      { question: 'What is TDEE?', answer: 'TDEE (total daily energy expenditure) is the total number of calories you burn each day, combining your basal metabolic rate with all physical activity — exercise, walking, work and everyday movement. It is the most important number for setting a fat-loss or muscle-gain calorie target.' },
      { question: 'How many calories below TDEE should I eat to lose weight?', answer: 'A deficit of 300 to 500 calories per day below your TDEE produces steady, sustainable fat loss of around 0.3 to 0.5 kg per week. Larger deficits speed up weight loss but increase the risk of muscle loss and hunger that undermines the diet.' },
      { question: 'How accurate is a TDEE calculator?', answer: 'A TDEE calculator gives a good starting estimate — usually within 10 to 15% of your actual burn. Track your weight over 2 to 3 weeks at the calculated target and adjust by 100 to 200 calories if you are not seeing the expected rate of change.' },
      { question: 'Does TDEE change when you diet?', answer: 'Yes. TDEE drops as you lose weight because there is less body mass to move and maintain. It also drops through metabolic adaptation — the body becomes more efficient under a prolonged deficit. Recalculating every 4 to 6 weeks keeps your target accurate.' },
    ],
  },
  {
    path: '/calculators/body-fat',
    title: 'Body Fat Percentage Calculator — No Callipers Needed',
    keywords: 'body fat percentage calculator, body fat calculator, US Navy body fat calculator, lean mass calculator, body composition calculator',
    description:
      'Free body fat calculator. Estimate your body fat percentage and lean mass from height, neck and waist (plus hips for women) with a tape measure.',
    h1: 'Body Fat Calculator',
    intro:
      'Body fat percentage answers what BMI cannot: how much of your weight is fat and how much is everything else. Two people at the same BMI can sit ten points apart here. This calculator uses the US Navy tape-measurement method — one of the most accessible accurate estimates without specialist equipment.',
    sections: [
      { h2: 'Healthy body fat ranges', points: [
        'Essential fat (men): 2-5%',
        'Essential fat (women): 10-13%',
        'Athletes (men): 6-13%',
        'Athletes (women): 14-20%',
        'Fitness (men): 14-17%',
        'Fitness (women): 21-24%',
        'Average (men): 18-24%',
        'Average (women): 25-31%',
      ] },
    ],
    faq: [
      { question: 'What is a healthy body fat percentage?', answer: 'For men, 10 to 20% is generally considered healthy; for women, 18 to 28%. Athletes typically sit lower — 6 to 13% for men and 14 to 20% for women. Going below essential fat levels (2-5% men, 10-13% women) carries serious health risks.' },
      { question: 'How accurate is the Navy body fat calculator?', answer: 'The US Navy method typically estimates body fat within 3 to 4 percentage points of a DEXA scan for most people. It is less accurate at very low or very high body fat levels. Consistent use of the same method over time tells you whether you are moving in the right direction, even if the absolute number is slightly off.' },
      { question: 'What is the difference between body fat percentage and BMI?', answer: 'BMI is calculated from height and weight alone and cannot distinguish between fat and muscle. Body fat percentage directly measures how much of your total weight is fat. A muscular athlete can have a high BMI but low body fat — body fat percentage catches this where BMI does not.' },
    ],
  },
  {
    path: '/calculators/ideal-weight',
    title: 'Ideal Weight Calculator — Healthy Range for Your Height',
    keywords: 'ideal weight calculator, healthy weight calculator, ideal weight for height, ideal body weight, weight calculator for height',
    description:
      'Free ideal weight calculator. Find a healthy weight range for your height and frame, and see why it is a range rather than a single number.',
    h1: 'Ideal Weight Calculator',
    intro:
      'Ideal weight is a range, not a single number you must hit. It is a reference point for a healthy weight at your height — where you sit inside it depends on how much muscle you carry. This calculator uses multiple formulas (Devine, Robinson, Miller, Hamwi) and shows you the full range.',
    faq: [
      { question: 'How is ideal weight calculated?', answer: 'Several formulas exist — Devine (1974), Robinson (1983), Miller (1983) and Hamwi (1964) are the most widely used. They are based on height and sex and give slightly different results. The average across formulas is a reasonable target range rather than a precise goal.' },
      { question: 'Should I aim to reach my ideal weight?', answer: 'Ideal weight is a reference range, not a mandatory target. Body composition matters more than the number on a scale — someone carrying more muscle than average may sit above the ideal weight range while being healthier than someone within it.' },
      { question: 'Is ideal weight the same for men and women?', answer: 'No. Men are expected to carry more muscle mass, so ideal weight formulas give a higher number for men than for women at the same height. The Devine formula, for example, gives men a higher baseline by about 2.3 kg per inch of height above 5 feet.' },
    ],
  },
  {
    path: '/calculators/macros',
    title: 'Macro Calculator — Protein, Carbs & Fat Targets — FitSmart',
    keywords: 'macro calculator, protein calculator, carbohydrate calculator, daily macros, calorie macro calculator, macro split, IIFYM calculator',
    description:
      'Free macro calculator. Get daily protein, carbohydrate and fat targets for fat loss, maintenance or muscle gain, based on your calories and goal.',
    h1: 'Macro Calculator',
    intro:
      'Calories decide whether weight moves; macros decide what that weight is. Enough protein in a deficit is the difference between losing fat and losing muscle along with it. Enter your goal, calorie target and body weight to get your personalised protein, carb and fat targets.',
    sections: [
      { h2: 'Recommended macro splits by goal', points: [
        'Fat loss: 40% protein, 35% carbs, 25% fat',
        'Muscle gain: 30% protein, 50% carbs, 20% fat',
        'Maintenance: 25-30% protein, 40-45% carbs, 25-30% fat',
        'Minimum protein regardless of goal: 1.6 g per kg of bodyweight',
      ] },
    ],
    faq: [
      { question: 'What are macros?', answer: 'Macros (macronutrients) are the three main nutrients that provide calories: protein, carbohydrates and fat. Protein and carbs provide 4 calories per gram; fat provides 9 calories per gram. Tracking macros gives you finer control over body composition than tracking calories alone.' },
      { question: 'How much protein do I need to build muscle?', answer: 'Research consistently shows that 1.6 to 2.2 grams of protein per kilogram of bodyweight per day is enough to maximise muscle protein synthesis. Going higher does not hurt but provides no additional muscle-building benefit. Spreading intake across 3 to 4 meals optimises absorption.' },
      { question: 'What macro split is best for fat loss?', answer: 'A higher-protein split (around 40% of calories from protein) is most effective for fat loss because protein preserves lean muscle during a calorie deficit and has a higher thermic effect than carbs or fat — you burn more calories digesting it. Carb and fat ratios are less critical than getting protein right.' },
      { question: 'Do I need to track macros every day?', answer: 'Not necessarily. Consistent tracking for 4 to 8 weeks builds enough awareness of portion sizes and food composition that most people can maintain progress with periodic checks. The goal is to build habits, not to track indefinitely.' },
    ],
  },
  {
    path: '/workouts',
    title: 'Free Workout Plans and Exercise Guides for Every Level',
    keywords: 'free workout plans, gym workout plans, home workout plans, beginner workout plan, fat loss workout, muscle gain workout, strength training plans',
    description:
      'Structured workout plans for strength, fat loss and general fitness, with proper form guidance for every exercise. Free, no-equipment options included.',
    h1: 'Free Workout Plans & Exercise Guides',
    intro:
      'Structured routines for strength, fat loss, muscle gain and general conditioning, whether you train in a gym or at home with no equipment. Each plan sets out the sets, reps and progression, and every exercise comes with form guidance so you train safely.',
    sections: [
      { h2: 'Workout plans by goal', points: [
        'Fat loss — calorie-burning circuits, HIIT and conditioning sessions',
        'Muscle gain — progressive overload strength training, push-pull-legs splits',
        'Beginner — foundational movement patterns, shorter sessions, lower intensity',
        'Home workouts — bodyweight-only plans, no equipment required',
        'Strength — compound lifts, linear progression for squat, bench, deadlift and overhead press',
      ] },
      { h2: 'What each plan includes', points: [
        'Weekly schedule with rest day placement',
        'Sets, reps, tempo and rest periods for every session',
        'Progression guide — when and how to increase the load',
        'Exercise demo videos for proper form on every movement',
        'A beginner modification for most exercises',
      ] },
    ],
    links: [{ href: '/exercises', label: 'Exercises by Muscle Group' }],
  },
  {
    path: '/exercises',
    title: 'Exercises by Muscle Group — Free Form-Check Videos | FitSmart',
    keywords: 'exercises by muscle group, gym exercises list, exercise form guide, workout exercises, strength exercises, free exercise videos',
    description:
      'Browse exercise demo videos by muscle group — chest, back, shoulders, biceps, triceps, abs, quads, hamstrings, glutes and calves. Free, no sign-up.',
    h1: 'Exercises by Muscle Group',
    intro:
      'Pick a muscle group to see a real exercise demo — quick form-check clips for chest, back, shoulders, arms, abs and legs. Free, no sign-up.',
  },
  {
    path: '/nutrition',
    title: 'Nutrition Guides, Macros and Meal Plans | FitSmart',
    keywords: 'nutrition guide, macro diet plan, calorie deficit guide, high protein diet, meal plan, diet guide, Indian diet plan, vegetarian nutrition',
    description:
      'Evidence-based nutrition guides: how to set macros, plan meals, hit a calorie deficit for fat loss, and eat enough protein — without fad diets.',
    h1: 'Evidence-Based Nutrition Guides',
    intro:
      'Nutrition explained without the fads: how to set your macros, build a calorie deficit that you can actually sustain, get enough protein, plan meals around your schedule, and understand which supplements are worth the money and which are not.',
    linksHeading: 'Indian food guides',
    links: [
      { href: '/calculators/indian-food', label: 'Indian food calorie calculator' },
      { href: '/blog/roti-calories-protein', label: 'Calories in 1 roti' },
      { href: '/blog/dal-protein-per-katori', label: 'Dal protein chart' },
      { href: '/blog/poha-calories-protein', label: 'Poha calories per plate' },
      { href: '/blog/protein-in-indian-foods', label: 'Protein in Indian foods' },
      { href: '/blog/indian-veg-diet-plan-muscle-gain', label: 'Veg diet plan for muscle gain' },
    ],
    sections: [
      { h2: 'Topics covered', points: [
        'How to calculate and set a calorie deficit that is sustainable for 12+ weeks',
        'Protein — how much you actually need, best sources, timing and spreading across meals',
        'Carbs and fat — why neither is the enemy and how to balance both around your goal',
        'Meal planning — building a weekly structure that does not require cooking every day',
        'Supplements — what the evidence actually says about creatine, protein powder, caffeine and fish oil',
        'Indian diet and vegetarian options — high-protein meal building with common ingredients',
      ] },
      { h2: 'Nutrition principles that work', points: [
        'Calories in vs calories out is the primary driver of weight change',
        'Protein (1.6-2.2 g per kg bodyweight) preserves muscle during fat loss',
        'No food is categorically off-limits — frequency and portion matter more than food choice',
        'Consistency over 80% of the time beats perfection briefly followed by abandonment',
      ] },
    ],
  },
  {
    path: '/programs',
    title: 'Free Workout Programs: Fat Loss, Muscle Gain, Beginner — FitSmart',
    keywords: 'training programs, fitness programs, structured workout programs, fat loss program, muscle gain program, beginner fitness program',
    description:
      'Complete multi-week training programs for beginners, fat loss and strength. Follow a plan with clear progression instead of guessing each session.',
    h1: 'Structured Training Programs',
    intro:
      'Complete multi-week programs that tell you exactly what to do each session, with built-in progression so you keep improving. Choose a beginner foundation, a fat-loss block or a strength cycle, and follow it rather than improvising every time you train.',
    // Every ProgramCard's "View program" button linked back to this same
    // page until the fix that added the four routes below — the exact bug
    // a user reported. Same reasoning as /calculators' links list: give
    // this listing page a real, crawlable path to each one.
    links: [
      { href: '/programs/30-day-kickstart', label: '30-Day Kickstart Challenge' },
      { href: '/programs/lean-and-strong', label: 'Lean & Strong' },
      { href: '/programs/hypertrophy-builder', label: 'Hypertrophy Builder' },
      { href: '/programs/home-shred', label: 'Home Shred' },
    ],
    faq: [
      { question: 'Which program should a complete beginner start with?', answer: 'Start with the 30-Day Kickstart Challenge: four weeks, five short 20-30 minute sessions a week, no equipment. It is designed to build the habit first. Once you finish it, Lean & Strong or Home Shred are natural next steps depending on whether you have gym access.' },
      { question: 'Can I follow these workout programs at home without equipment?', answer: 'Yes. The 30-Day Kickstart Challenge and Home Shred need no equipment at all. Home Shred is a six-week HIIT and conditioning plan with follow-along timers and low-impact options. Lean & Strong and Hypertrophy Builder are strength programs that work best with weights.' },
      { question: 'Which program is best for fat loss and which for muscle gain?', answer: 'For fat loss, Home Shred (6 weeks, no equipment) or Lean & Strong (8 weeks, strength training plus macro guidance) fit best. For muscle gain, Hypertrophy Builder is a 12-week push-pull-legs split with built-in deload weeks. Results still depend mainly on your food and sleep.' },
      { question: 'How many days a week do the programs take?', answer: '30-Day Kickstart, Home Shred and Hypertrophy Builder are five days a week; Lean & Strong is four. Rest days are part of every plan, so you recover between harder sessions.' },
      { question: 'Are the programs free?', answer: 'Yes. Every program on FitSmart is free and needs no sign-up. Creating an account only adds a dashboard with a tracker that saves your readings on your device.' },
    ],
  },
  {
    path: '/programs/30-day-kickstart',
    title: '30-Day Kickstart Challenge — 4-Week Beginner Habit Plan',
    keywords: '30 day fitness challenge, beginner workout plan, 30 day kickstart, beginner fitness challenge, no equipment workout challenge',
    description:
      'A month-long guided plan that turns fitness into a daily habit with short, achievable 20-30 minute sessions, 5 days a week, no equipment required.',
    h1: '30-Day Kickstart Challenge',
    intro:
      'Four weeks, five short sessions a week, no equipment — built to get the habit in place before anything else. The goal is not intensity; it is still training on day 25, which is where most people who start from nothing actually fall off.',
  },
  {
    path: '/programs/lean-and-strong',
    title: 'Lean & Strong — 8-Week Fat Loss & Muscle Program',
    keywords: 'lean and strong program, body recomposition program, fat loss muscle gain, 8 week fitness program, lose fat gain muscle',
    description:
      'An 8-week body-recomposition program pairing progressive strength training with macro guidance and weekly check-ins to lose fat and keep muscle.',
    h1: 'Lean & Strong',
    intro:
      'Eight weeks, four sessions a week, pairing progressive strength blocks with macro guidance so the scale moving down does not just mean muscle going with it. Weekly check-ins keep the plan honest instead of static.',
  },
  {
    path: '/programs/hypertrophy-builder',
    title: 'Hypertrophy Builder — 12-Week Muscle Gain Program',
    keywords: 'hypertrophy program, muscle building program, push pull legs split, 12 week muscle program, PPL workout, muscle gain training',
    description:
      'A 12-week push-pull-legs split with auto-regulated volume and built-in deload weeks, engineered for maximum lean-mass gains.',
    h1: 'Hypertrophy Builder',
    intro:
      'Twelve weeks of a push-pull-legs split, five days a week, with auto-regulated volume and deload weeks built into the plan rather than left for you to guess when to take one.',
  },
  {
    path: '/programs/home-shred',
    title: 'Home Shred — 6-Week Fat Loss Program, No Equipment',
    keywords: 'home workout fat loss, HIIT program no equipment, home shred workout, fat loss at home, bodyweight fat loss program, no gym fat loss',
    description:
      'Six weeks of equipment-free HIIT and conditioning for fat loss, with follow-along timers and low-impact options — do it in a living room, hotel or dorm.',
    h1: 'Home Shred',
    intro:
      'Six weeks of equipment-free HIIT and conditioning, five days a week, with follow-along timers and low-impact options for anyone whose joints do not love standard HIIT. Works in a living room, hotel room or dorm.',
  },
  {
    path: '/yoga-course',
    // title, description, intro and sections are filled from src/data/yogaCourse.ts below.
    title: 'Free Yoga Course for Beginners — FitSmart',
    keywords: 'yoga course for beginners, free yoga course, beginner yoga sequence, yoga at home, follow along yoga',
    description: 'A free beginner yoga course with follow-along sessions.',
    h1: 'A free yoga course, one session at a time',
    intro: 'A free beginner yoga course.',
  },
  {
    path: '/ai-coach',
    title: 'Free Workout and Meal Plan Generator (AI Coach) — FitSmart',
    keywords: 'workout plan generator, meal plan generator, weekly workout schedule, 8 week fitness plan, AI coach, free workout generator',
    description:
      'Generate a free workout, meal day, weekly schedule or 8-week goal plan for fat loss, muscle gain, strength or endurance. Runs in your browser, no sign-up.',
    h1: 'AI Coach: Workout and Meal Plan Generator',
    intro:
      'Pick a mode, describe your goal in a few words and get a ready-made workout, meal day, weekly schedule or 8-week roadmap. It builds the plan on your device from rule-based templates for fat loss, muscle gain, strength, endurance or general fitness. It is not a live AI model and it does not chat.',
    sections: [
      { h2: 'What it can generate', points: [
        'A workout for fat loss, muscle gain, strength, endurance or general fitness',
        'A meal day with a vegetarian option, to adjust to your calorie target from the calculators',
        'A 7-day training schedule with built-in recovery',
        'An 8-week goal roadmap with a review every two weeks',
        'A short daily motivation note',
      ] },
      { h2: 'How to get a useful result', points: [
        'Name your goal in the prompt: words like lose, fat loss, muscle, gain, strength, endurance or cardio pick the template',
        'Add the word vegetarian to get a vegetarian meal day',
        'Treat the result as a starting point and adjust the exercises, loads and portions to you',
      ] },
      { h2: 'What it is not', points: [
        'Not a live AI model: the plans come from fixed templates, so they do not account for your experience, equipment or injuries',
        'Not medical advice: speak to a qualified professional before changing your training or diet if you have a health condition',
        'Not a replacement for the calculators: use them for your calorie and protein numbers, then bring the plan here',
      ] },
    ],
  },
  {
    path: '/blog',
    title: 'Fitness and Nutrition Articles, Written Plainly | FitSmart',
    keywords: 'fitness articles, nutrition articles, workout tips, health fitness blog, science-based fitness, FitSmart blog',
    description:
      'Practical articles on training, nutrition and health science — including HIIT versus steady-state cardio, protein intake and recovery.',
    h1: 'Fitness & Nutrition Articles',
    intro:
      'Practical, research-backed articles on the questions people actually ask: HIIT versus steady-state cardio for fat loss, how much protein you really need, how long recovery should take, and which training variables matter most.',
    // Every BlogCard's link pointed at /blog#<slug>, which nothing read —
    // same orphan-page bug already fixed on /programs and /calculators.
    // These six titles/descriptions are pulled straight from
    // data/content.ts's blogPosts array, not invented.
    links: [
      { href: '/blog/progressive-overload-guide', label: "The Beginner's Guide to Progressive Overload" },
      { href: '/blog/calories-you-need', label: 'How Many Calories Do You Actually Need?' },
      { href: '/blog/mobility-desk-posture', label: '5 Mobility Drills to Fix Desk Posture' },
      { href: '/blog/hiit-vs-steady-state', label: 'HIIT vs Steady-State Cardio: Which Burns More Fat?' },
      { href: '/blog/sleep-fitness-tool', label: 'Sleep: The Most Underrated Fitness Tool' },
      { href: '/blog/indian-veg-diet-plan-muscle-gain', label: "Indian Veg Diet Plan for Muscle Gain (No Eggs, No Meat)" },
      { href: '/blog/protein-in-indian-foods', label: "Protein in Indian Foods: A Simple Chart per 100g and per Serving" },
      { href: '/blog/high-protein-indian-breakfast', label: "10 High-Protein Indian Breakfast Ideas (Veg and Egg)" },
      { href: '/blog/indian-diet-plan-for-weight-loss', label: "Indian Diet Plan for Weight Loss: A Realistic Calorie-Deficit Approach" },
      { href: '/blog/home-workout-no-equipment-beginners', label: "Home Workout for Beginners: 20 Minutes, No Equipment" },
      { href: '/blog/full-body-workout-3-days-beginners', label: "3-Day Full-Body Gym Workout Plan for Beginners" },
    ],
  },
  {
    path: '/blog/progressive-overload-guide',
    title: "The Beginner's Guide to Progressive Overload — FitSmart",
    keywords: 'progressive overload, progressive overload guide, how to build strength, beginners strength training, progressive overload explained',
    description:
      'The single most important principle for building strength and muscle — explained simply, with rep targets, load increments and a practical 4-week starter plan.',
    h1: "The Beginner's Guide to Progressive Overload",
    intro:
      'Progressive overload is the single most important principle for building strength and muscle: consistently making your training harder over time, whether by adding weight, reps, sets or reducing rest. Without it, adaptation stops and the body has no reason to keep changing. This guide explains the principle simply, with practical rep targets, load increment guidance and a 4-week starter plan you can begin this week.',
  },
  {
    path: '/blog/calories-you-need',
    title: 'How Many Calories Do You Actually Need? — FitSmart',
    keywords: 'how many calories do I need, calorie needs, daily calorie requirement, TDEE calories, BMR calories, calorie target',
    description:
      'BMR, TDEE and calorie targets demystified — how to calculate your maintenance number and set a deficit or surplus that you can actually stick to.',
    h1: 'How Many Calories Do You Actually Need?',
    intro:
      'Most calorie estimates are either too low (crash-diet territory) or too high (maintenance or above). The right number depends on your BMR — the calories your body burns at rest — multiplied by your actual activity level to get your TDEE. This article demystifies both numbers, shows you how to calculate your personal maintenance calorie target, and explains how to set a deficit or surplus that produces results you can actually sustain beyond a few weeks.',
  },
  {
    path: '/blog/mobility-desk-posture',
    title: '5 Mobility Drills to Fix Desk Posture — FitSmart',
    keywords: 'desk posture exercises, mobility drills, fix desk posture, office worker exercises, posture correction exercises, hip flexor stretch',
    description:
      'Sitting all day? These five daily mobility drills open your hips and shoulders, fix your thoracic spine and undo the damage of a desk job.',
    h1: '5 Mobility Drills to Fix Desk Posture',
    intro:
      'Sitting for 8 or more hours a day compresses the hip flexors, rounds the thoracic spine and pulls the shoulders forward — and those patterns carry directly into training, increasing injury risk on squats, deadlifts and pressing movements. These five daily mobility drills take under 10 minutes and specifically target the areas most damaged by desk work: hip flexors, thoracic rotation, shoulder external rotation and posterior chain length.',
  },
  {
    path: '/blog/hiit-vs-steady-state',
    title: 'HIIT vs Steady-State Cardio: Which Burns More Fat? — FitSmart',
    keywords: 'HIIT vs steady state cardio, best cardio for fat loss, HIIT fat loss, cardio for weight loss, HIIT vs running',
    description:
      'HIIT or steady-state cardio for fat loss? The evidence-based answer, how each burns calories differently, and how to combine both for the best results.',
    h1: 'HIIT vs Steady-State Cardio: Which Burns More Fat?',
    intro:
      'HIIT alternates short bursts of near-maximal effort with brief recovery, like 30 seconds hard and 15 seconds easy, repeated for 15 to 20 minutes. Steady-state cardio holds one moderate, conversational pace for a longer stretch, such as a 30 to 45 minute jog or cycle. They feel completely different and burn calories through different mechanisms, so the honest answer to which burns more fat depends on what you are actually measuring.',
  },
  {
    path: '/blog/sleep-fitness-tool',
    title: 'Sleep: The Most Underrated Fitness Tool — FitSmart',
    keywords: 'sleep and muscle recovery, sleep for fitness, how sleep affects muscle growth, sleep habits for recovery, sleep and fat loss',
    description:
      'Why quality sleep beats most supplements for muscle recovery and growth — plus simple habits to wind down faster and recover harder while you rest.',
    h1: 'Sleep: The Most Underrated Fitness Tool',
    intro:
      'Most of the physiological processes that actually build muscle and burn fat happen during sleep: growth hormone peaks in the first hours, testosterone recovers overnight, and muscle protein synthesis runs at its highest rate while you rest. Cutting sleep short — even by an hour or two — measurably reduces muscle gain, increases fat storage and impairs gym performance the next day. This article explains the mechanisms and gives you specific, practical habits to improve sleep quality starting tonight.',
  },
  {
    path: '/about',
    title: 'About FitSmart — Who Builds These Calculators and Why',
    keywords: 'about FitSmart, FitSmart fitness platform, fitness calculator app, free fitness tools, FitSmart about',
    description:
      'FitSmart builds free, evidence-based fitness calculators, workout plans and nutrition guides. Learn what we build and the principles behind it.',
    h1: 'About FitSmart',
    intro:
      'FitSmart builds free fitness tools grounded in evidence rather than trends: calculators that show their working, training plans with real progression, and nutrition guidance that does not depend on buying anything. It is built and written by one person, Akshay Mahajan.',
    sections: [
      { h2: 'What we stand for', points: [
        'Fitness is hard enough. Our product never should be.',
        'We build on science, not fads or hype.',
        'Beginner to athlete, every body is welcome here.',
        'We design for habits that last a lifetime, not a month.',
      ] },
      { h2: 'How we got here', points: [
        'SmartFit began as a small fitness site: a BMI calculator, a diet plan, an exercise list and a 30-day plan.',
        'Calculators, workout plans, training programs, nutrition guides and the AI Coach arrived in the rebuilt site.',
        'The brand became FitSmart to match the domain, and every calculator got its own page.',
        'Full-length articles, reference guides and muscle-by-muscle demo videos were added.',
      ] },
      { h2: 'Who builds it', points: [
        'FitSmart is built and written by Akshay Mahajan, working from Surat, Gujarat, India.',
        'Every calculator, plan and guide on the site is free to use, with no account required.',
      ] },
    ],
  },
  {
    path: '/contact',
    title: 'Contact FitSmart — Questions, Corrections and Feedback',
    keywords: 'contact FitSmart, FitSmart support, fitness calculator help, contact fitness app, FitSmart enquiry',
    description: 'Get in touch with FitSmart about a question, a correction to a calculator or a guide, or a partnership enquiry. We read and reply to everything.',
    h1: 'Contact FitSmart',
    // The name, address and phone are spelled out here, not just rendered by
    // React, so the crawlers that read this file without running JavaScript can
    // match them against the same details published anywhere else.
    intro:
      'Questions, corrections or partnership enquiries are all welcome — send a message and we will get back to you. ' +
      'FitSmart is run by Akshay Mahajan from Surat, Gujarat, India. ' +
      'Email akshaymad0608@gmail.com or call +91 76008 85080, Monday to Saturday, 10:00 AM to 8:00 PM IST.',
    sections: [
      { h2: 'How to reach us', points: [
        'Email: akshaymad0608@gmail.com — the fastest route, and the one we check first.',
        'Phone: +91 76008 85080, Monday to Saturday, 10:00 AM to 8:00 PM IST.',
        'Location: Surat, Gujarat, India.',
      ] },
      { h2: 'What to write about', points: [
        'A correction to a calculator, a guide or an article — these get priority, and we name the fix in the changelog.',
        'A question about which program, calculator or plan fits your goal.',
        'Partnership, press or contribution enquiries.',
      ] },
      { h2: 'What to expect', points: [
        'A real person reads every message, and we usually reply within one business day.',
        'We never add your address to a mailing list because you contacted us.',
      ] },
    ],
  },
  {
    path: '/help',
    title: 'Help Centre — Using the FitSmart Calculators and Plans',
    keywords: 'FitSmart help, fitness calculator FAQ, how to use FitSmart, fitness app help, FitSmart FAQ',
    description: 'Answers to common questions about the FitSmart calculators, workout plans, accounts and the AI coach — how each works and how to use it.',
    h1: 'Help & Frequently Asked Questions',
    intro: 'Common questions about the calculators, the training plans, accounts and the AI coach, answered in one place.',
    sections: [
      { h2: 'Where to find things', points: [
        'Health numbers (BMI, calories, protein, macros, body fat, water): the Calculators page.',
        'Training: Programs for multi-week plans, Workouts for single sessions, Exercises for form cues by muscle group.',
        'Food: Nutrition and the Articles section for Indian diet guides.',
        'Still stuck? Email akshaymad0608@gmail.com and include the page you were on and what you expected to happen.',
      ] },
    ],
    // Mirrors helpFaqs in src/pages/legal.tsx. Kept in sync by hand — React's
    // Seo.tsx already injects the same FAQPage schema client-side, but that
    // useEffect never runs for non-JS AI crawlers (GPTBot, ClaudeBot,
    // PerplexityBot — all explicitly welcomed in robots.txt), so it needs to
    // ship in the static HTML too or those crawlers see zero structured data
    // on the one page whose whole job is answering questions.
    faq: [
      {
        question: 'How do I get started with FitSmart?',
        answer:
          'Start with a program that matches your goal, use the calculators to set your calorie and protein targets, then let the AI Coach fill in the details.',
      },
      {
        question: 'How do the calculators work?',
        answer:
          'Enter your details once on the Calculators page to see every metric — BMI, BMR, TDEE, body fat, ideal weight and macros — and download a PDF report to keep.',
      },
      {
        question: 'What if I need more help?',
        answer: 'Email akshaymad0608@gmail.com any time — we usually reply within one business day.',
      },
    ],
  },
  // Legal and utility routes. These need unique titles mainly so they stop
  // competing with the homepage in search — /disclaimer and /contact were
  // outranking it purely because every route shipped identical HTML.
  {
    path: '/privacy',
    title: 'Privacy Policy — What FitSmart Collects and Never Stores',
    description: 'How FitSmart collects, uses and protects your data, what stays in your browser, what we never store, and the choices you have over any of it.',
    h1: 'Privacy Policy',
    intro: 'How FitSmart collects, uses and protects your personal data. Last updated July 1, 2026.',
    sections: [
      { h2: 'Overview', points: [
        'FitSmart is built privacy-first. The calculators and AI Coach run entirely in your browser, and your inputs are stored locally on your device by default — not on our servers.',
      ] },
      { h2: 'Information we collect', points: [
        'If you subscribe to our newsletter or contact us, we collect the details you provide (such as your email address and message).',
        'We may collect anonymous, aggregated analytics to understand how the product is used and to improve it. This never includes your health metrics.',
      ] },
      { h2: 'How we use information', points: [
        'To respond to your enquiries, send updates you have opted into, and improve FitSmart. We never sell your personal data to third parties.',
      ] },
      { h2: 'Your choices', points: [
        'You can unsubscribe from emails at any time, clear locally-stored data from your browser, and request deletion of any information you have shared with us.',
      ] },
      { h2: 'Contact', points: [
        'Questions about privacy? Email akshaymad0608@gmail.com and we will respond promptly.',
      ] },
    ],
  },
  {
    path: '/terms',
    title: 'Terms and Conditions for Using FitSmart | FitSmart',
    description: 'The terms that apply when you use FitSmart — what the calculators and plans are, what they are not, and the limits of what we can promise.',
    h1: 'Terms of Service',
    intro: 'The terms that apply when you use the FitSmart website and tools. Last updated July 1, 2026.',
    sections: [
      { h2: 'Acceptance of terms', points: [
        'By using FitSmart, you agree to these terms. If you do not agree, please do not use the service.',
      ] },
      { h2: 'Use of the service', points: [
        'FitSmart provides fitness and nutrition information for educational purposes. You agree to use it lawfully and not to misuse or attempt to disrupt the service.',
      ] },
      { h2: 'Health disclaimer', points: [
        'Content on FitSmart is not medical advice. Always consult a qualified professional before beginning any exercise or nutrition program, especially if you have a health condition.',
      ] },
      { h2: 'Intellectual property', points: [
        'All FitSmart branding, content and code are owned by FitSmart and protected by law.',
      ] },
      { h2: 'Changes', points: [
        'We may update these terms from time to time. Continued use constitutes acceptance of the updated terms.',
      ] },
    ],
  },
  {
    path: '/cookies',
    title: 'Cookie Policy — Which Cookies FitSmart Uses and Why',
    description: 'Which cookies FitSmart uses, what each one is for, how long they last, and how to control or clear them from your browser at any time.',
    h1: 'Cookie Policy',
    intro: 'Which cookies FitSmart uses, what they do, and how you can control them. Last updated July 1, 2026.',
    sections: [
      { h2: 'What we use', points: [
        'FitSmart uses essential local storage to remember your theme preference and any inputs you save.',
        'Advertising: we show ads through Google AdSense. Google and its partners, as third-party vendors, use cookies (including the DoubleClick cookie) to serve ads based on your visits to this and other websites.',
        'You can opt out of personalised advertising in Google Ads Settings (adssettings.google.com) or at aboutads.info. To see how Google uses data from sites that use its services, visit policies.google.com/technologies/partner-sites.',
      ] },
      { h2: 'Managing cookies', points: [
        'You can clear local storage and cookies at any time from your browser settings.',
      ] },
    ],
  },
  {
    path: '/disclaimer',
    title: 'Disclaimer — FitSmart Is Not Medical Advice, Read This',
    description: 'FitSmart provides general fitness and nutrition information, not medical advice. What that means for you, and when to speak to a doctor first.',
    h1: 'Medical Disclaimer',
    intro: 'FitSmart provides general fitness and nutrition information. It is not medical advice — speak to a qualified professional before changing your training or diet.',
    sections: [
      { h2: 'Not medical advice', points: [
        'All content — including workouts, nutrition guidance and calculator results — is for general informational and educational purposes only and is not a substitute for professional medical advice, diagnosis or treatment.',
      ] },
      { h2: 'Assumption of risk', points: [
        'Physical exercise carries inherent risks. By following any FitSmart content, you do so at your own risk and take full responsibility for your health and safety.',
      ] },
      { h2: 'Accuracy', points: [
        'Calculator results are estimates based on established formulas and may not reflect your individual physiology.',
      ] },
    ],
  },
  {
    path: '/accessibility',
    title: 'Accessibility at FitSmart — What We Do and What Is Next',
    description: 'How FitSmart works towards an accessible experience for everyone — keyboard navigation, contrast, screen readers, and what we are still fixing.',
    h1: 'Accessibility Statement',
    intro: 'How FitSmart works towards an accessible experience, and how to report a barrier you hit.',
    sections: [
      { h2: 'Our commitment', points: [
        'We aim to meet WCAG 2.1 AA standards. FitSmart is built with semantic HTML, keyboard navigation, visible focus states, sufficient colour contrast and screen-reader-friendly labels.',
      ] },
      { h2: 'What is in place today', points: [
        'A "Skip to content" link on every page, visible when you tab to it, so keyboard users can bypass the navigation.',
        'Every interactive control can be reached and used with the keyboard, with a visible focus outline.',
        'Form fields and buttons carry text labels that screen readers announce, and pages use a clear heading structure.',
        'A light and a dark theme, switchable from the header, and animation that respects the reduce-motion setting on your device.',
        'Layouts that reflow on small screens and when text is zoomed, so nothing relies on a fixed width.',
      ] },
      { h2: 'Known limitations', points: [
        'The exercise demo clips are short, silent videos without captions. Each exercise page therefore also gives the form cue in text.',
        'Third-party widgets we embed, such as Google sign-in and advertising, are controlled by their providers and may not meet the same standard.',
      ] },
      { h2: 'Ongoing work', points: [
        'Accessibility is never finished. We continuously test and improve.',
        'If you encounter a barrier, please email akshaymad0608@gmail.com so we can fix it.',
      ] },
    ],
  },
  { path: '/careers', title: 'Careers at FitSmart — Open Roles and How to Reach Us', description: 'Open roles at FitSmart and how to get in touch about working on the calculators, the training plans or the nutrition guides behind them.', h1: 'Careers at FitSmart', intro: 'Open roles and how to get in touch about working with us.', noindex: true },
  { path: '/press', title: 'Press and Media — FitSmart Brand Assets and Enquiries', description: 'Brand assets, logos and press enquiries for FitSmart — what you may use, how to credit it, and who to contact about a story or interview.', h1: 'Press & Media', intro: 'Brand assets, background and press enquiries.', noindex: true },
  {
    path: '/sitemap',
    title: 'Sitemap — Every Page on FitSmart in One Plain List',
    description: 'Every page on FitSmart in one plain list — calculators, workout plans, nutrition guides, articles and the policy pages, all in one place.',
    h1: 'Sitemap',
    intro: 'Every page on FitSmart, in one list — the calculators, the training programs, the workout and nutrition guides, the articles and the policy pages.',
    // A sitemap page whose static HTML was the words "Every page on FitSmart,
    // in one list." and nothing else. The list is the page; here it is.
    linksHeading: 'Every page',
    links: [
      { href: '/', label: 'Home' },
      { href: '/calculators', label: 'Health calculators' },
      { href: '/calculators/bmi', label: 'BMI calculator' },
      { href: '/calculators/bmr', label: 'BMR calculator' },
      { href: '/calculators/tdee', label: 'TDEE calculator' },
      { href: '/calculators/body-fat', label: 'Body fat percentage calculator' },
      { href: '/calculators/ideal-weight', label: 'Ideal weight calculator' },
      { href: '/calculators/macros', label: 'Macro calculator' },
      { href: '/calculators/protein', label: 'Protein calculator' },
      { href: '/calculators/calorie', label: 'Calorie calculator' },
      { href: '/calculators/water-intake', label: 'Water intake calculator' },
      { href: '/calculators/indian-food', label: 'Indian food calorie calculator' },
      { href: '/workouts', label: 'Workout plans' },
      { href: '/exercises', label: 'Exercises by muscle group' },
      { href: '/programs', label: 'Training programs' },
      { href: '/programs/30-day-kickstart', label: '30-Day Kickstart Challenge' },
      { href: '/programs/lean-and-strong', label: 'Lean & Strong' },
      { href: '/programs/hypertrophy-builder', label: 'Hypertrophy Builder' },
      { href: '/programs/home-shred', label: 'Home Shred' },
      { href: '/nutrition', label: 'Nutrition guides' },
      { href: '/yoga-course', label: 'Free yoga course' },
      { href: '/ai-coach', label: 'AI fitness coach' },
      { href: '/blog', label: 'Articles' },
      { href: '/about', label: 'About FitSmart' },
      { href: '/contact', label: 'Contact' },
      { href: '/help', label: 'Help centre' },
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms of service' },
      { href: '/cookies', label: 'Cookie policy' },
      { href: '/disclaimer', label: 'Medical disclaimer' },
      { href: '/accessibility', label: 'Accessibility statement' },
    ],
  },
  {
    path: "/blog/indian-veg-diet-plan-muscle-gain",
    title: "Indian Veg Diet Plan for Muscle Gain — FitSmart",
    keywords: "indian veg diet plan for muscle gain, vegetarian muscle building diet india, veg protein diet plan, indian vegetarian diet for muscle building",
    description:
      "A practical Indian vegetarian diet plan for muscle gain: a full day of meals, protein per food, portions and how to rotate dal, paneer, soya and curd.",
    h1: "Indian Veg Diet Plan for Muscle Gain (No Eggs, No Meat)",
    intro:
      "You can build muscle on a fully vegetarian Indian diet. The target is the same as for anyone else, roughly 1.6 to 2.2 g of protein per kg of body weight a day, and the food list is simply different. This plan shows a full day built from dal, paneer, soya chunks, curd, sattu and peanuts, what each one contributes, and how to rotate them through the week so it stays affordable and does not get boring.",
  },
  {
    path: "/blog/protein-in-indian-foods",
    title: "Protein in Indian Foods per 100g — FitSmart",
    keywords: "protein in indian foods, protein chart indian food, protein in dal, protein in paneer per 100g, high protein indian foods",
    description:
      "Protein in Indian foods per 100g and per serving: dal, paneer, rajma, chana, eggs, chicken, curd, soya chunks and peanuts, raw versus cooked.",
    h1: "Protein in Indian Foods: A Simple Chart per 100g and per Serving",
    intro:
      "Most protein charts are built around chicken breast and whey, which is not how most Indian households eat. This guide lists the protein content of everyday Indian foods per 100 g and per typical serving, explains why raw and cooked numbers differ so much, and shows how to estimate a day of protein without logging every bite.",
  },
  {
    path: "/blog/high-protein-indian-breakfast",
    title: "High-Protein Indian Breakfast Ideas — FitSmart",
    keywords: "high protein indian breakfast, indian breakfast for muscle gain, protein breakfast ideas india, veg high protein breakfast",
    description:
      "Ten high-protein Indian breakfast ideas with rough protein counts: moong chilla, paneer bhurji, egg bhurji, sattu, sprouts, poha with peanuts and curd oats.",
    h1: "10 High-Protein Indian Breakfast Ideas (Veg and Egg)",
    intro:
      "Most Indian breakfasts, such as paratha, poha and upma, are mostly carbohydrate and end up with 6 to 10 g of protein. This list of ten swaps and additions gets a breakfast to 15 to 30 g of protein using ingredients already in an Indian kitchen, with rough protein counts and what to pair each one with.",
  },
  {
    path: "/blog/indian-diet-plan-for-weight-loss",
    title: "Indian Diet Plan for Weight Loss — FitSmart",
    keywords: "indian diet plan for weight loss, weight loss diet india, calorie deficit indian food, how to lose weight with indian food",
    description:
      "A realistic Indian diet plan for weight loss: set a calorie deficit, keep protein high, adjust rice and roti portions and track progress without crash dieting.",
    h1: "Indian Diet Plan for Weight Loss: A Realistic Calorie-Deficit Approach",
    intro:
      "You do not need to give up roti, rice or dal to lose fat. Weight loss comes from a modest, steady calorie deficit, enough protein to protect muscle, and portions you can keep up for months. This guide explains how to set the deficit using your own numbers, how to adjust an ordinary Indian plate, and how to tell whether it is working.",
  },
  {
    path: "/blog/home-workout-no-equipment-beginners",
    title: "Home Workout for Beginners, No Equipment — FitSmart",
    keywords: "home workout for beginners, no equipment workout, bodyweight workout at home, 20 minute home workout india",
    description:
      "A 20-minute no-equipment home workout for beginners: six bodyweight moves with sets, reps, form tips and how to make it harder over four weeks.",
    h1: "Home Workout for Beginners: 20 Minutes, No Equipment",
    intro:
      "You do not need a gym to start. This 20-minute routine uses six bodyweight movements that train the whole body, with sets and reps for a complete beginner, the form points that matter, and a simple way to make it harder each week.",
  },
  {
    path: "/blog/full-body-workout-3-days-beginners",
    title: "3-Day Full-Body Gym Plan for Beginners — FitSmart",
    keywords: "3 day full body workout, beginner gym workout plan, full body workout for beginners, gym routine for beginners india",
    description:
      "A beginner 3-day full-body gym workout plan: exercises, sets, reps, rest times, how to add weight safely and when to move on to a more advanced split.",
    h1: "3-Day Full-Body Gym Workout Plan for Beginners",
    intro:
      "If you are new to the gym, a full-body routine three days a week is one of the simplest ways to build strength and muscle. This plan lists the exercises, sets, reps and rest times for each day, how to add weight without hurting yourself, and the signs it is time to change.",
  },
];

// Only these 6 links ever shipped in NAV — every route carried it, but the 6
// calculator sub-pages and 11 legal/utility routes below had nothing
// crawlable pointing at them, on any page. They existed only via
// sitemap.xml. Same fix already applied on aimastertools, QUICK-RESUME- and
// akshay.website this week: add every route here so a non-JS crawler has a
// path to all of them, not just the top six.
const NAV =
  '<nav aria-label="Sections">' +
  '<a href="/calculators">Health calculators</a> · ' +
  '<a href="/calculators/bmi">BMI</a> · ' +
  '<a href="/calculators/bmr">BMR</a> · ' +
  '<a href="/calculators/tdee">TDEE</a> · ' +
  '<a href="/calculators/body-fat">Body fat %</a> · ' +
  '<a href="/calculators/ideal-weight">Ideal weight</a> · ' +
  '<a href="/calculators/macros">Macros</a> · ' +
  '<a href="/calculators/protein">Protein</a> · ' +
  '<a href="/calculators/calorie">Calories</a> · ' +
  '<a href="/calculators/water-intake">Water intake</a> · ' +
  '<a href="/workouts">Workout plans</a> · ' +
  '<a href="/exercises">Exercises by Muscle</a> · ' +
  '<a href="/programs">Training programs</a> · ' +
  '<a href="/nutrition">Nutrition guides</a> · ' +
  '<a href="/yoga-course">Yoga course</a> · ' +
  '<a href="/ai-coach">AI coach</a> · ' +
  '<a href="/blog">Articles</a> · ' +
  '<a href="/about">About</a> · ' +
  '<a href="/contact">Contact</a> · ' +
  '<a href="/help">Help</a> · ' +
  '<a href="/careers">Careers</a> · ' +
  '<a href="/press">Press</a> · ' +
  '<a href="/sitemap">Sitemap</a> · ' +
  '<a href="/privacy">Privacy</a> · ' +
  '<a href="/terms">Terms</a> · ' +
  '<a href="/cookies">Cookies</a> · ' +
  '<a href="/disclaimer">Disclaimer</a> · ' +
  '<a href="/accessibility">Accessibility</a> · ' +
  '<a href="/bmi-calculator-for-indians.html">BMI for Indians</a> · ' +
  '<a href="/fitness-guidelines-reference.html">Guidelines Reference</a> · ' +
  '<a href="/calculators/indian-food">Indian food calories</a>' +
  '</nav>';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const template = readFileSync(join(DIST, 'index.html'), 'utf-8');

// The articles live in src/data/content.ts. Read them from there so the static
// HTML a crawler gets before any JavaScript runs carries the whole article, not
// just the one-paragraph intro written by hand in ROUTES above.
const contentSrc = readFileSync('src/data/content.ts', 'utf-8');
// The articles now compute their tables from data/indianFoods.ts, so this file is
// bundled and run instead of having its text evaluated.
const loadData = async (entry) => {
  const out = await build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral',
    alias: { '@': join(process.cwd(), 'src') },
    logLevel: 'error',
  });
  return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].contents).toString('base64')}`);
};
const { blogPosts: BLOG_POSTS } = await loadData('src/data/content.ts');
const { blogMeta: BLOG_META, HEALTH_NOTE, IFCT_NOTE, lastChanged } = await loadData('src/data/blogMeta.ts');
const { indianFoods: FOODS, nutrientsFor } = await loadData('src/data/indianFoods.ts');
for (const post of BLOG_POSTS) {
  if (!BLOG_META[post.slug]) throw new Error(`prerender: no blogMeta entry for ${post.slug}`);
  for (const l of BLOG_META[post.slug].related) {
    const m = l.to.match(/^\/blog\/(.+)$/);
    if (m && !BLOG_POSTS.some((p) => p.slug === m[1])) throw new Error(`prerender: ${post.slug} links to missing ${l.to}`);
  }
}
if (new Set(BLOG_POSTS.map((p) => p.id)).size !== BLOG_POSTS.length) throw new Error('prerender: duplicate blog post id');
if (BLOG_POSTS.length < 6) throw new Error(`prerender: only ${BLOG_POSTS.length} blog posts parsed from content.ts`);

/**
 * Search Console's index report flagged pages in sitemap.xml as Soft 404 on
 * 2026-10-07. A soft 404 is what a 200 response looks like to a crawler when
 * the HTML carries no real content, and that is exactly what these routes
 * shipped: an h1, one intro sentence, and the nav. The four /programs/:slug
 * pages and /exercises each have a page full of content in the React app,
 * sourced from the two data files below — so read them from there, the same
 * way BLOG_POSTS is read above, rather than restating them in ROUTES where
 * the two copies would drift.
 */
const parseArray = (src, decl, file) => {
  const i = src.indexOf(decl);
  if (i === -1) throw new Error(`prerender: ${decl} not found in ${file}`);
  const start = i + decl.length - 1;
  return eval(src.slice(start, src.indexOf('\n];', start) + 2));
};

const PROGRAMS_GUIDE = parseArray(contentSrc, 'export const programsGuide: { heading: string; points: string[] }[] = [', 'content.ts');
const programsIndex = ROUTES.find((r) => r.path === '/programs');
programsIndex.sections = [...(programsIndex.sections || []), ...PROGRAMS_GUIDE.map((g) => ({ h2: g.heading, points: g.points }))];

const PROGRAMS = parseArray(contentSrc, 'export const programs: Program[] = [', 'content.ts');
if (PROGRAMS.length < 4) throw new Error(`prerender: only ${PROGRAMS.length} programs parsed from content.ts`);

// Yoga course route: built from the same data file the page and player use,
// so the sessions, minutes and pose counts in the static HTML cannot drift.
const yogaSrc = readFileSync('src/data/yogaCourse.ts', 'utf-8');
globalThis.s = (pose, seconds, cue) => ({ pose, seconds, cue }); // helper the data file uses
const YOGA_COURSE = parseArray(yogaSrc, 'export const yogaCourse: CourseSession[] = [', 'yogaCourse.ts');
delete globalThis.s;
if (YOGA_COURSE.length < 5) throw new Error(`prerender: only ${YOGA_COURSE.length} yoga sessions parsed from yogaCourse.ts`);
{
  const mins = (ses) => Math.round(ses.steps.reduce((n, st) => n + st.seconds, 0) / 60);
  const total = YOGA_COURSE.reduce((n, ses) => n + mins(ses), 0);
  const r = ROUTES.find((x) => x.path === '/yoga-course');
  r.title = `Free Yoga Course for Beginners: ${YOGA_COURSE.length} Guided Sessions — FitSmart`;
  r.description = `A free beginner yoga course: ${YOGA_COURSE.length} follow-along sessions, ${total} minutes in total, with every pose explained. No sign-up, no equipment but a mat.`;
  r.intro = `${YOGA_COURSE.length} guided sessions, ${total} minutes in total. Each pose has a timer, a breath cue and a safety note, and the sessions run in your browser with no sign-up. All you need is a mat. Do the sessions in order: the first four build up to the full Sunrise flow.`;
  r.sections = [
    { h2: 'The sessions', points: YOGA_COURSE.map((ses, i) => `Session ${i + 1}: ${ses.title} (${mins(ses)} min, ${ses.focus.toLowerCase()}): ${ses.summary}`) },
    { h2: 'Practise safely', points: [
      'Move only as far as feels comfortable; pain is a signal to ease off or skip the pose',
      'Bend your knees in folds and downward dog if your back or hamstrings feel tight',
      'Use a folded blanket under your knees or hips, and a block or cushion to make poses easier',
      'If you are pregnant, injured or managing a health condition, ask your doctor which poses suit you first',
    ] },
  ];
}

const musclesSrc = readFileSync('src/data/muscles.ts', 'utf-8');
const MUSCLE_GROUPS = parseArray(musclesSrc, 'export const muscleGroups: MuscleGroup[] = [', 'muscles.ts');
if (MUSCLE_GROUPS.length < 10) throw new Error(`prerender: only ${MUSCLE_GROUPS.length} muscle groups parsed from muscles.ts`);

for (const program of PROGRAMS) {
  const route = ROUTES.find((r) => r.path === `/programs/${program.slug}`);
  if (!route) throw new Error(`prerender: no route for /programs/${program.slug}`);
  route.sections = [
    { h2: 'At a glance', points: [
      `Goal: ${program.goal}`,
      `Level: ${program.level}`,
      `Length: ${program.weeks} weeks`,
      `Training days: ${program.daysPerWeek} per week`,
    ] },
    { h2: 'What the program is', points: [program.plan?.overview || program.summary] },
    { h2: 'What is included', points: program.highlights },
  ];
  // The written plan (data/content.ts) goes into the static HTML too, so the
  // page a crawler reads carries the full sessions, not just the summary.
  const plan = program.plan;
  if (plan) {
    route.sections.push(
      { h2: 'Who this program is for', points: plan.whoFor },
      { h2: 'Who it is not for', points: plan.notFor },
      { h2: 'Equipment', points: plan.equipment },
      { h2: 'Warm-up before every session', points: plan.warmup },
      ...plan.phases.flatMap((ph) => [
        { h2: ph.name, points: [ph.goal] },
        ...ph.days.map((d) => ({
          h2: `${ph.name} — ${d.day}: ${d.focus}`,
          points: d.exercises.map((e) =>
            [e.name, e.sets !== '—' ? `${e.sets} sets` : '', e.reps !== '—' ? e.reps : '', e.rest ? `rest ${e.rest}` : '', e.note || '']
              .filter(Boolean)
              .join(' · '),
          ),
        })),
      ]),
      { h2: 'How to progress', points: [plan.progression] },
      { h2: 'Coaching tips', points: plan.tips },
      ...plan.faqs.map((f) => ({ h2: f.question, points: [f.answer] })),
      { h2: 'Safety', points: [plan.safety] },
    );
    route.faq = plan.faqs;
  }
  route.linksHeading = 'Plan your numbers first';
  route.links = [
    { href: '/calculators/tdee', label: 'Work out your daily calories (TDEE)' },
    { href: '/calculators/macros', label: 'Set your protein, carbs and fat' },
    { href: '/programs', label: 'Compare all training programs' },
    ...(program.plan?.related || [])
      .map((r) => BLOG_POSTS.find((b) => b.slug === r))
      .filter(Boolean)
      .map((b) => ({ href: `/blog/${b.slug}`, label: b.title })),
  ];
}

/**
 * Calculator pages (src/features/calculators/pages.ts), workout pages
 * (data/workouts.ts) and muscle-group pages (data/muscleGuides.ts) are read
 * from the same files React renders from, so the static HTML a crawler gets
 * never drifts from what visitors see. Hand-written ROUTES entries above win
 * where they exist; anything missing is generated here.
 */
const parseObject = (src, decl, file) => {
  const i = src.indexOf(decl);
  if (i === -1) throw new Error(`prerender: ${decl} not found in ${file}`);
  const start = i + decl.length - 1;
  return eval('(' + src.slice(start, src.indexOf('\n};', start) + 2) + ')');
};

const pagesSrc = readFileSync('src/features/calculators/pages.ts', 'utf-8');
const CALC_PAGES = parseArray(pagesSrc, 'export const CALCULATOR_PAGES: CalculatorPage[] = [', 'pages.ts');
const CALC_SOURCES = parseObject(pagesSrc, 'export const CALCULATOR_SOURCES: Record<string, CalculatorSource[]> = {', 'pages.ts');
const CALC_GUIDE = parseArray(pagesSrc, 'export const CALCULATORS_GUIDE: { heading: string; points: string[] }[] = [', 'pages.ts');
if (CALC_PAGES.length < 9) throw new Error(`prerender: only ${CALC_PAGES.length} calculator pages parsed from pages.ts`);

const calcIndex = ROUTES.find((r) => r.path === '/calculators');
calcIndex.sections = [...(calcIndex.sections || []), ...CALC_GUIDE.map((g) => ({ h2: g.heading, points: g.points }))];

for (const page of CALC_PAGES) {
  const path = `/calculators/${page.slug}`;
  let route = ROUTES.find((r) => r.path === path);
  if (!route) {
    route = {
      path,
      title: `${page.title} — FitSmart`,
      keywords: page.keywords.join(', '),
      description: page.description,
      h1: page.h1,
      intro: page.intro,
      sections: [
        { h2: 'How it is calculated', points: [page.formula] },
        { h2: 'Key facts', points: page.facts },
      ],
      faq: page.faqs.map((f) => ({ question: f.q, answer: f.a })),
    };
    ROUTES.push(route);
  }
  route.sections = [...(route.sections || []), ...(page.extra || []).map((e) => ({ h2: e.heading, points: e.points }))];
  if (page.slug === 'indian-food') {
    // The same list the calculator shows, so a crawler reads the numbers too.
    for (const group of new Set(FOODS.map((f) => f.group))) {
      route.sections.push({
        h2: `${group}: calories and protein`,
        points: FOODS.filter((f) => f.group === group).map((f) => {
          const v = nutrientsFor(f.recipe);
          return `${f.name} (${f.serving}): ${Math.round(v.kcal)} kcal, ${v.protein.toFixed(1)} g protein`;
        }),
      });
    }
  }
  const sources = CALC_SOURCES[page.slug];
  if (sources?.length) route.sections.push({ h2: 'Sources and method', points: sources });
  route.links = [
    ...(route.links || []),
    ...CALC_PAGES.filter((c) => c.slug !== page.slug).map((c) => ({ href: `/calculators/${c.slug}`, label: `${c.name} calculator` })),
  ];
  route.linksHeading = route.linksHeading || 'Other calculators';
  if (page.slug === 'indian-food') {
    route.links.unshift(
      ...BLOG_META['roti-calories-protein'].related.filter((l) => l.to.startsWith('/blog/')).map((l) => ({ href: l.to, label: l.label })),
      { href: '/blog/roti-calories-protein', label: 'Calories in 1 roti' },
    );
  }
}

const workoutsSrc = readFileSync('src/data/workouts.ts', 'utf-8');
const WORKOUTS = parseArray(workoutsSrc, 'export const workouts: Workout[] = [', 'workouts.ts');
const WORKOUT_CATS = parseArray(workoutsSrc, 'export const workoutCategories: WorkoutCategory[] = [', 'workouts.ts');
if (WORKOUTS.length < 6) throw new Error(`prerender: only ${WORKOUTS.length} workouts parsed from workouts.ts`);
const YOGA_POSES = parseArray(readFileSync('src/data/yogaPoses.ts', 'utf-8'), 'export const yogaPoses: YogaPose[] = [', 'yogaPoses.ts');

const workoutDescription = (w) => {
  const full = `${w.summary} ${w.durationMin} min, ${w.difficulty.toLowerCase()}, ${w.equipment.join(', ').toLowerCase()}.`;
  if (full.length <= 160) return full;
  if (w.summary.length <= 160) return w.summary;
  return w.summary.slice(0, 157).replace(/\s+\S*$/, '') + '...';
};
for (const w of WORKOUTS) {
  const cat = WORKOUT_CATS.find((c) => c.key === w.category);
  ROUTES.push({
    path: `/workouts/${w.slug}`,
    title: `${w.name} — ${w.durationMin}-Minute ${cat?.label || 'Workout'} — FitSmart`,
    keywords: `${w.name.toLowerCase()}, ${(cat?.label || 'workout').toLowerCase()} plan, free workout`,
    description: workoutDescription(w),
    h1: w.name,
    intro: w.summary,
    sections: [
      { h2: 'At a glance', points: [
        `Category: ${cat?.label || w.category}`,
        `Level: ${w.difficulty}`,
        `Duration: ${w.durationMin} minutes`,
        `Estimated calories: about ${w.calories} kcal`,
        `Equipment: ${w.equipment.join(', ')}`,
        `Focus: ${w.focus}`,
        `Muscles worked: ${w.muscles.join(', ')}`,
      ] },
      { h2: 'How to do this workout', points: w.instructions },
      { h2: 'Coaching tips', points: w.tips },
      { h2: 'Benefits', points: w.benefits },
      ...((w.focusMuscles || []).length ? [{ h2: 'Focus muscles', points: w.focusMuscles.map((k) => MUSCLE_GROUPS.find((m) => m.key === k)?.label).filter(Boolean) }] : []),
      ...(w.videos?.some((v) => v.motion) ? [{ h2: '3D movement guide', points: w.videos.filter((v) => v.motion).map((v) => `${v.title}: working muscles ${(v.muscles || w.focusMuscles || []).join(', ')}`) }] : []),
      ...(w.videos?.length ? [{ h2: 'Watch the moves', points: w.videos.map((v) => `${v.title} (demo clip)`) }] : []),
      ...((w.poses || []).map((id) => YOGA_POSES.find((p) => p.id === id)).filter(Boolean).flatMap((p) => [
        { h2: `${p.name} (${p.sanskrit})`, points: [...p.cues, `Breath: ${p.breath}`, p.caution] },
      ])),
    ],
    linksHeading: 'Keep going',
    links: [
      { href: '/workouts', label: 'All workout plans' },
      { href: '/programs', label: 'Full training programs' },
      { href: '/calculators/calorie', label: 'Set your daily calories' },
      ...WORKOUTS.filter((o) => o.slug !== w.slug).map((o) => ({ href: `/workouts/${o.slug}`, label: o.name })),
    ],
  });
}
const workoutsRoute = ROUTES.find((r) => r.path === '/workouts');
workoutsRoute.links = [
  ...(workoutsRoute.links || []),
  ...WORKOUTS.map((w) => ({ href: `/workouts/${w.slug}`, label: w.name })),
];
workoutsRoute.linksHeading = workoutsRoute.linksHeading || 'Workouts';

const guidesSrc = readFileSync('src/data/muscleGuides.ts', 'utf-8');
const MUSCLE_CUES = parseObject(guidesSrc, 'export const exerciseCues: Record<string, string> = {', 'muscleGuides.ts');
const EXERCISE_MOTION = parseObject(readFileSync('src/features/motion3d/motions.ts', 'utf-8'), 'export const EXERCISE_MOTION: Record<string, string> = {', 'motions.ts');
const MUSCLE_GUIDES = parseObject(guidesSrc, 'export const muscleGuides: Record<string, MuscleGuide> = {', 'muscleGuides.ts');

const GUIDES_PUBLISHED = guidesSrc.match(/export const muscleGuidesPublished = '(\d{4}-\d{2}-\d{2})'/)?.[1];
if (!GUIDES_PUBLISHED) throw new Error('prerender: no muscleGuidesPublished date in muscleGuides.ts');

for (const group of MUSCLE_GROUPS) {
  const guide = MUSCLE_GUIDES[group.key];
  if (!guide) throw new Error(`prerender: no guide for muscle group ${group.key}`);
  const lc = group.label.toLowerCase();
  ROUTES.push({
    path: `/exercises/${group.key}`,
    title: `${group.label} Exercises — Form Cues, Sets and Reps — FitSmart`,
    keywords: `${lc} exercises, ${lc} workout, how to train ${lc}, gym exercises`,
    description: `Best ${lc} exercises with form cues, demo videos, how many sets and reps to do, and the mistakes to avoid. Free, no sign-up.`,
    h1: `${group.label} exercises`,
    published: GUIDES_PUBLISHED,
    intro: guide.intro,
    sections: [
      { h2: `${group.label} exercises with form cues`, points: group.exercises.map((e) => `${e.name}: ${MUSCLE_CUES[e.name] || 'Move through a full range of motion under control.'}${e.note ? ` Note: ${e.note}` : ''}`) },
      { h2: '3D movement guide', points: group.exercises.filter((e) => EXERCISE_MOTION[e.name]).map((e) => `${e.name}: 3D figure, ${lc} glow as they work`) },
      { h2: `How to train ${lc}`, points: guide.howToTrain },
      { h2: 'Common mistakes', points: guide.mistakes },
    ],
    faq: guide.faqs,
    linksHeading: 'Other muscle groups',
    links: [
      ...MUSCLE_GROUPS.filter((m) => m.key !== group.key).map((m) => ({ href: `/exercises/${m.key}`, label: `${m.label} exercises` })),
      { href: '/programs', label: 'Follow a training program' },
      { href: '/calculators/protein', label: 'Work out your protein target' },
    ],
  });
}

// Articles added to content.ts get a route (and a link from /blog and /sitemap)
// automatically; the hand-written entries above keep their custom titles.
const BLOG_TITLE_OVERRIDES = {
  '1500-calorie-indian-diet-plan': '1500 Calorie Indian Diet Plan (Veg and Non-Veg) — FitSmart',
  'high-protein-diet-hostel-budget-india': 'High-Protein Hostel Diet on a Budget in India — FitSmart',
  'bmi-vs-body-fat-for-indians': 'BMI vs Body Fat for Indians — FitSmart',
  'how-much-protein-per-day-india': 'How Much Protein Per Day? Indian Diet Guide — FitSmart',
};
const blogRoute = ROUTES.find((r) => r.path === '/blog');
const sitemapRoute = ROUTES.find((r) => r.path === '/sitemap');
for (const post of BLOG_POSTS) {
  const path = `/blog/${post.slug}`;
  if (!ROUTES.find((r) => r.path === path)) {
    ROUTES.push({
      path,
      title: BLOG_TITLE_OVERRIDES[post.slug] || `${post.title} — FitSmart`,
      keywords: post.tags.join(', '),
      description: post.excerpt,
      h1: post.title,
      intro: post.excerpt,
    });
    for (const target of [blogRoute, sitemapRoute]) {
      if (target?.links && !target.links.some((l) => l.href === path)) target.links.push({ href: path, label: post.title });
    }
  }
}

sitemapRoute.links.push(
  ...WORKOUTS.map((w) => ({ href: `/workouts/${w.slug}`, label: w.name })),
  ...MUSCLE_GROUPS.map((m) => ({ href: `/exercises/${m.key}`, label: `${m.label} exercises` })),
);

// Hand-written blog routes and generated ones both get the FAQ schema and the
// same onward links the article shows.
for (const post of BLOG_POSTS) {
  const route = ROUTES.find((r) => r.path === `/blog/${post.slug}`);
  if (post.faqs) route.faq = post.faqs;
  route.links = BLOG_META[post.slug].related.map((l) => ({ href: l.to, label: l.label }));
  route.linksHeading = 'Read or use next';
  route.lastmod = lastChanged(post);
}

const exercisesRoute = ROUTES.find((r) => r.path === '/exercises');
if (!exercisesRoute) throw new Error('prerender: no /exercises route');
exercisesRoute.sections = MUSCLE_GROUPS.map((group) => ({
  h2: `${group.label} exercises`,
  points: group.exercises.map((e) => e.name),
}));
exercisesRoute.linksHeading = 'Guides by muscle group';
exercisesRoute.links = MUSCLE_GROUPS.map((group) => ({ href: `/exercises/${group.key}`, label: `${group.label} exercises: form cues, sets and reps` }));

// A point is plain text, or { label, url } for a source with a page to open.
const pointHtml = (p) => {
  if (typeof p === 'string') return esc(p);
  return p.url ? `<a href="${esc(p.url)}" rel="noopener">${esc(p.label)}</a>` : esc(p.label);
};

const cell = 'padding:8px 12px;border-bottom:1px solid #ddd;text-align:left';
const tableHtml = (t) =>
  `<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:15px;min-width:520px"><caption style="text-align:left;font-weight:600;padding:8px 0">${esc(t.caption)}</caption>` +
  `<thead><tr>${t.head.map((h) => `<th scope="col" style="${cell}">${esc(h)}</th>`).join('')}</tr></thead>` +
  `<tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td style="${cell}">${esc(c)}</td>` : `<th scope="row" style="${cell}">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

const articleHtml = (route) => {
  const post = route.path.startsWith('/blog/') && BLOG_POSTS.find((p) => `/blog/${p.slug}` === route.path);
  if (!post?.body?.length) return '';
  const h2 = (t) => `<h2 style="font-size:22px;margin:30px 0 10px">${esc(t)}</h2>`;
  const para = (t) => `<p style="font-size:16px;line-height:1.7;color:#333">${esc(t)}</p>`;
  const day = (d) => `<time datetime="${d}">${new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>`;
  const { sources } = BLOG_META[post.slug];
  return (
    `<p style="font-size:14px;color:#666">By ${esc(post.author)}, ${day(post.date)}${post.updated ? `, updated ${day(post.updated)}` : ''}</p>` +
    post.body.map((s) => h2(s.heading) + s.paragraphs.map(para).join('') + (s.table ? tableHtml(s.table) : '')).join('') +
    (post.faqs ? h2('Common questions') + post.faqs.map((f) => `<h3 style="font-size:17px;margin:18px 0 6px">${esc(f.question)}</h3>${para(f.answer)}`).join('') : '') +
    (sources
      ? h2('Sources') +
        `<ul style="font-size:15px;line-height:1.6;padding-left:20px">${sources.map((s) => `<li>${pointHtml(s)}</li>`).join('')}</ul>` +
        (sources.some((s) => s.url.includes('IFCT2017')) ? para(IFCT_NOTE) : '')
      : '') +
    para(HEALTH_NOTE)
  );
};

// path -> h1, so a nested route (e.g. /programs/:slug) can name its parent
// in the breadcrumb without repeating the title text by hand.
const h1ByPath = Object.fromEntries(ROUTES.map((r) => [r.path, r.h1]));

/**
 * Breadcrumb + (optional) FAQPage JSON-LD, baked directly into the static
 * HTML. Seo.tsx already injects the same breadcrumb/FAQ schema client-side
 * via a useEffect, but that never runs for AI crawlers that don't execute
 * JS (GPTBot, ClaudeBot, PerplexityBot — all explicitly welcomed in
 * robots.txt for GEO/AEO). Organization + WebSite schema already ship
 * statically in index.html's template and so reach every route already;
 * this closes the gap for the per-page schema that template can't cover.
 */
function pageSchema(route) {
  const graph = [];
  const url = `${SITE}${route.path}`;
  if (route.path !== '/') {
    const segments = route.path.split('/').filter(Boolean);
    const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }];
    let acc = '';
    segments.forEach((seg, i) => {
      acc += '/' + seg;
      const name = i === segments.length - 1 ? route.h1 : h1ByPath[acc] || seg;
      crumbs.push({ '@type': 'ListItem', position: i + 2, name, item: SITE + acc });
    });
    graph.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs });
  }
  // Article schema for blog posts. BlogDetail.tsx emits the same through <Seo schema>,
  // but only client-side; Ahrefs' site audit and non-JS crawlers read this static
  // HTML, where every post was reported as an article page without Article markup.
  const post = route.path.startsWith('/blog/') && BLOG_POSTS.find((p) => `/blog/${p.slug}` === route.path);
  if (post) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: lastChanged(post),
      author: { '@type': 'Person', name: post.author },
      publisher: {
        '@type': 'Organization',
        name: 'FitSmart',
        logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` },
      },
      mainEntityOfPage: url,
      ...(post.image ? { image: `${SITE}${post.image}` } : {}),
    });
  }
  // Muscle-group guides are articles too, published under the site's name.
  // ExerciseDetail.tsx emits the same through <Seo schema>.
  if (route.published) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: route.h1,
      description: route.description,
      datePublished: route.published,
      author: { '@type': 'Organization', name: 'FitSmart', url: SITE },
      publisher: {
        '@type': 'Organization',
        name: 'FitSmart',
        logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` },
      },
      mainEntityOfPage: url,
    });
  }
  if (route.faq?.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return graph;
}

let count = 0;
for (const route of ROUTES) {
  const url = `${SITE}${route.path}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`);
  html = html.replace(/<meta\s+name="description"[\s\S]*?>/, `<meta name="description" content="${esc(route.description)}" />`);
  if (route.keywords) html = html.replace(/<meta name="keywords"[^>]*>/, `<meta name="keywords" content="${esc(route.keywords)}" />`);
  html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = html.replace(/<meta property="og:title"[\s\S]*?>/, `<meta property="og:title" content="${esc(route.title)}" />`);
  html = html.replace(/<meta\s+property="og:description"[\s\S]*?>/, `<meta property="og:description" content="${esc(route.description)}" />`);
  html = html.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = html.replace(/<meta name="twitter:title"[\s\S]*?>/, `<meta name="twitter:title" content="${esc(route.title)}" />`);
  html = html.replace(/<meta\s+name="twitter:description"[\s\S]*?>/, `<meta name="twitter:description" content="${esc(route.description)}" />`);

  // Thin utility pages stay reachable but out of search, same as the React <Seo noindex>.
  if (route.noindex) html = html.replace('</head>', '<meta name="robots" content="noindex, follow" /></head>');

  const schemaGraph = pageSchema(route);
  if (schemaGraph.length) {
    const schemaTag = schemaGraph
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
      .join('');
    html = html.replace('</head>', `${schemaTag}</head>`);
  }

  // Crawlable body per route. React replaces #root's children on mount, so this
  // is only ever seen by non-JS crawlers and the first Google pass.
  const sectionsHtml = (route.sections || [])
    .map((s) =>
      `<h2 style="font-size:20px;margin:28px 0 10px">${esc(s.h2)}</h2>` +
      `<ul style="font-size:15px;line-height:1.6;color:#444;padding-left:20px">${s.points.map((p) => `<li>${pointHtml(p)}</li>`).join('')}</ul>`,
    )
    .join('');
  // Plain-text points can't link anywhere. /calculators listed its six
  // sub-calculators nowhere crawlable — this renders route.links as real
  // <a> tags instead, same mechanism added to the portfolio site's
  // prerender.mjs for the same reason.
  const linksHtml = route.links?.length
    ? `<h2 style="font-size:20px;margin:28px 0 10px">${esc(route.linksHeading || 'On this page')}</h2>` +
      `<ul style="font-size:15px;line-height:1.6;color:#444;padding-left:20px">${route.links
        .map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`)
        .join('')}</ul>`
    : '';
  const seoBlock =
    `<div id="prerender-seo" style="max-width:760px;margin:0 auto;padding:48px 20px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif">` +
    `<h1 style="font-size:30px;line-height:1.2;margin:0 0 14px">${esc(route.h1)}</h1>` +
    `<p style="font-size:17px;line-height:1.6;color:#444">${esc(route.intro)}</p>` +
    (route.published
      ? `<p style="font-size:14px;color:#666">Published <time datetime="${route.published}">${new Date(route.published).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time> by FitSmart</p>`
      : '') +
    `${articleHtml(route)}${linksHtml}${sectionsHtml}${NAV}</div>`;
  html = html.replace(/<div id="prerender-seo"[\s\S]*?<\/nav><\/div>/, seoBlock);

  const outPath = route.path === '/' ? join(DIST, 'index.html') : join(DIST, route.path.slice(1), 'index.html');
  if (route.path !== '/') mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log(`prerendered ${route.path}`);
  count++;
}

console.log(`\nPrerender complete: ${count} routes`);

/* ---------------------------------------------------------------- sitemap -- */

/**
 * Built from the same route list, not maintained by hand.
 *
 * public/sitemap.xml had drifted to nine URLs while this file was prerendering
 * far more — every route added since was live, crawlable and absent from the
 * one file whose job is to announce it. Generating it here means the two can
 * no longer disagree.
 */

/**
 * Standalone static HTML pages living directly in public/ — not React
 * routes, so ROUTES/prerender never touches them, but they still need a
 * sitemap entry or they repeat the exact "exists, but nowhere else knows
 * it" problem this file was written to stop. Same reasoning as NAV below:
 * add each one here so it isn't silently orphaned again.
 */
const EXTRA_STATIC_PAGES = [
  '/bmi-calculator-for-indians.html',
  '/fitness-guidelines-reference.html',
];

const priorityFor = (path) => {
  if (path === '/') return '1.0';
  if (/^\/(workouts|nutrition|calculators|programs)$/.test(path)) return '0.9';
  if (path.startsWith('/calculators/')) return '0.8';
  if (/^\/(ai-coach|blog|about)$/.test(path)) return '0.7';
  if (/^\/(privacy|terms|cookies|disclaimer|accessibility|careers|press|sitemap)$/.test(path)) return '0.3';
  if (EXTRA_STATIC_PAGES.includes(path)) return '0.7';
  return '0.5';
};
const changefreqFor = (path) =>
  path === '/blog' ? 'daily' : /^\/(privacy|terms|cookies|disclaimer|accessibility)$/.test(path) ? 'yearly' : 'monthly';

// Only articles have a real "last changed" date. Stamping every page with the
// build date said all of them changed on every deploy, which teaches a crawler
// to ignore the field, so pages without a known date leave it out.
const lastmodByPath = Object.fromEntries(
  ROUTES.map((r) => [r.path, r.lastmod || r.published]).filter(([, d]) => d),
);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  [...ROUTES.filter((r) => !r.noindex).map((r) => r.path), ...EXTRA_STATIC_PAGES]
    .map(
      (path) =>
        `  <url><loc>${SITE}${path === '/' ? '/' : path}</loc>` +
        (lastmodByPath[path] ? `<lastmod>${lastmodByPath[path]}</lastmod>` : '') +
        `<changefreq>${changefreqFor(path)}</changefreq><priority>${priorityFor(path)}</priority></url>`,
    )
    .join('\n') +
  `\n</urlset>\n`;

writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
writeFileSync(join('public', 'sitemap.xml'), sitemap);
console.log(`sitemap.xml: ${ROUTES.filter((r) => !r.noindex).length + EXTRA_STATIC_PAGES.length} urls`);
