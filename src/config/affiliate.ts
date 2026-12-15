/**
 * Affiliate setup for the shopping boxes under selected articles.
 *
 * AMAZON_IN_TAG is empty on purpose. While it is empty the boxes show only the
 * "how to check before you buy" checklist and NO shopping links or disclosure,
 * so nothing affiliate-related is published before the account exists.
 *
 * To switch the links on, join Amazon Associates India, put your tracking ID
 * here (for example "yourname-21") and redeploy. Amazon's rules require the
 * disclosure line and a valid ID, so do not add links without both.
 */
export const AMAZON_IN_TAG = '';

export const AFFILIATE_DISCLOSURE =
  'As an Amazon Associate we earn from qualifying purchases. The shopping links above are affiliate links: ' +
  'they cost you nothing extra, and they do not change what we write about a product.';

export interface AffiliateGuide {
  title: string;
  intro: string;
  /** General, non-brand checks. These match what the article itself explains. */
  checklist: string[];
  /** Generic search terms, not specific brands or product IDs. */
  searches: { label: string; query: string }[];
  note?: string;
}

const protein: AffiliateGuide = {
  title: 'Before you buy protein powder',
  intro:
    'Food first: a powder only fills the gap between what you eat and your daily target. If you decide you need one, check these.',
  checklist: [
    'Protein per scoop and the scoop size are both printed on the label.',
    'A valid FSSAI licence number, batch number, manufacturing date and expiry date are on the pack.',
    'Compare price per gram of protein, not price per tub.',
    'Buy from the brand store or an authorised seller, and check the seal.',
    'If you have kidney or liver disease, a milk, soy or egg allergy, or you are pregnant, ask your doctor first.',
  ],
  searches: [
    { label: 'Whey protein', query: 'whey protein powder' },
    { label: 'Plant protein', query: 'plant protein powder' },
    { label: 'Shaker bottle', query: 'protein shaker bottle' },
  ],
};

const creatine: AffiliateGuide = {
  title: 'Before you buy creatine',
  intro:
    'Plain creatine monohydrate is the form the research supports, so there is no need to pay more for fancy versions.',
  checklist: [
    'The ingredient list says creatine monohydrate and nothing else you did not expect.',
    'A valid FSSAI licence number, batch number and expiry date are on the pack.',
    'The usual amount is 3 to 5 grams a day, so check how many servings the tub really gives.',
    'Buy from the brand store or an authorised seller, and check the seal.',
    'If you have kidney problems, take medicines that affect the kidneys, or are pregnant or breastfeeding, ask your doctor first.',
  ],
  searches: [
    { label: 'Creatine monohydrate', query: 'creatine monohydrate unflavoured' },
    { label: 'Measuring scoop or kitchen scale', query: 'digital kitchen scale' },
  ],
};

/** Keyed by blog post slug. */
export const affiliateGuides: Record<string, AffiliateGuide> = {
  'protein-powder-india-do-you-need-it-how-to-choose': protein,
  'how-much-protein-per-day-india': {
    ...protein,
    title: 'If you need a powder to reach your target',
    intro: 'Most people can get there with food. If you still fall short, here is what to check.',
  },
  'creatine-for-beginners-india-what-it-does-who-should-skip': creatine,
};

export const amazonSearchUrl = (query: string): string =>
  `https://www.amazon.in/s?k=${encodeURIComponent(query)}&tag=${encodeURIComponent(AMAZON_IN_TAG)}`;
