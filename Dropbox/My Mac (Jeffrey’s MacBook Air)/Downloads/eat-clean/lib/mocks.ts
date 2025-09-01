// lib/mocks.ts
// Deterministic placeholder data + helpers for the UI (no network/db)

export type AgeBand = 'toddler_1_3' | 'child_4_8';

export type Product = {
  id: string;
  gtin: string;
  name: string;
  brand: string;
  category: 'Yogurt' | 'Cereal' | 'Snacks' | 'Drinks';
  image: string;
  nova: 1 | 2 | 3 | 4;
  isOrganic: boolean;
  packaging?: string[];
  nutrition: {
    perServing: {
      energyKcal: number;
      sugar_g: number;
      sodium_mg: number;
      sat_fat_g: number;
      protein_g: number;
      fiber_g: number;
    };
    micros: {
      calcium_dv?: number; // %
      vitD_dv?: number; // %
      iron_dv?: number; // %
      zinc_dv?: number; // %
      omega3_mg?: number;
    };
    fv_percent?: number; // fruit/veg %
    whole_grain_percent?: number;
    has_probiotics?: boolean;
  };
  additives: {
    code: string; // e.g., "Red40"
    name: string; // "Red 40"
    risk: 'low' | 'moderate' | 'high';
    percentADI?: number; // 0.0-1.0 if known; undefined means unknown
  }[];
};

export type ScoreBreakdown = {
  nutritional: {
    sugar_penalty: number;
    sodium_penalty: number;
    satfat_penalty: number;
    protein_bonus: number;
    fiber_bonus: number;
    micros_bonus: number;
    growth_shield: number;
    subtotal: number;
  };
  additives_processing: {
    items: {
      code: string;
      risk: 'low' | 'moderate' | 'high';
      percentADI?: number;
      penalty: number;
    }[];
    nova: number;
    subtotal: number;
  };
  organic_safety: number;
  personalization: number;
  category_bonus: number;
};

export type ScoreSummary = {
  final: number; // 0..100
  label: 'Great' | 'Good' | 'Limit' | 'Avoid';
  badges: string[]; // e.g., ["🦴 Strong Bones", "🧠 Brain Booster"]
  breakdown: ScoreBreakdown;
};

export type Swap = {
  id: string;
  name: string;
  brand: string;
  score: number;
  image: string;
};

export type WeeklyInsights = {
  avgSugarPerServing_g: number[];
  percentUltraProcessed: number; // 0..100
  categoriesScanned: { label: string; value: number }[];
  coachNote: string;
};

export type ScanHistoryItem = Pick<Product, 'id' | 'name' | 'brand' | 'image' | 'category'> & {
  score: number;
  scannedAt: string;
};

export type TopPickCategory = Product['category'];

export const TOP_PICK_CATEGORIES: TopPickCategory[] = [
  'Yogurt',
  'Cereal', 
  'Snacks',
  'Drinks'
];

// ---------- Deterministic Fixtures ----------

const PRODUCTS: Record<string, Product> = {
  '123': {
    id: '123',
    gtin: '0001112223334',
    name: 'Kids Yogurt Drink',
    brand: 'HappyCow',
    category: 'Yogurt',
    image: 'https://picsum.photos/seed/yogurt/640/640',
    nova: 3,
    isOrganic: true,
    packaging: ['BPA-free'],
    nutrition: {
      perServing: {
        energyKcal: 110,
        sugar_g: 6,
        sodium_mg: 85,
        sat_fat_g: 1.5,
        protein_g: 6,
        fiber_g: 0,
      },
      micros: { calcium_dv: 30, vitD_dv: 30, iron_dv: 2, omega3_mg: 0 },
      fv_percent: 0,
      whole_grain_percent: 0,
      has_probiotics: true,
    },
    additives: [{ code: 'NaturalFlavor', name: 'Natural Flavor', risk: 'low' }],
  },
  'cereal-1': {
    id: 'cereal-1',
    gtin: '0005556667778',
    name: 'Honey Oat Crunch',
    brand: 'MorningMoose',
    category: 'Cereal',
    image: 'https://picsum.photos/seed/cereal/640/640',
    nova: 4,
    isOrganic: false,
    nutrition: {
      perServing: {
        energyKcal: 180,
        sugar_g: 9,
        sodium_mg: 210,
        sat_fat_g: 0.5,
        protein_g: 4,
        fiber_g: 3,
      },
      micros: { iron_dv: 25, zinc_dv: 10, calcium_dv: 2 },
      whole_grain_percent: 51,
    },
    additives: [{ code: 'BHT', name: 'Butylated Hydroxytoluene', risk: 'moderate' }],
  },
  'snack-1': {
    id: 'snack-1',
    gtin: '0009998887776',
    name: 'Fruit Gummies (Kids)',
    brand: 'FunBites',
    category: 'Snacks',
    image: 'https://picsum.photos/seed/snacks/640/640',
    nova: 4,
    isOrganic: false,
    nutrition: {
      perServing: {
        energyKcal: 90,
        sugar_g: 10,
        sodium_mg: 15,
        sat_fat_g: 0,
        protein_g: 1,
        fiber_g: 0,
      },
      micros: {},
      fv_percent: 0,
    },
    additives: [
      { code: 'Red40', name: 'Red 40', risk: 'high' },
      { code: 'Yellow5', name: 'Yellow 5', risk: 'moderate' },
    ],
  },
  'yog-plain': {
    id: 'yog-plain',
    gtin: '0001112229999',
    name: 'Plain Yogurt Cup',
    brand: 'Meadow',
    category: 'Yogurt',
    image: 'https://picsum.photos/seed/plain/640/640',
    nova: 3,
    isOrganic: true,
    nutrition: {
      perServing: {
        energyKcal: 90,
        sugar_g: 3,
        sodium_mg: 60,
        sat_fat_g: 1,
        protein_g: 9,
        fiber_g: 0,
      },
      micros: { calcium_dv: 20, vitD_dv: 10 },
      has_probiotics: true,
    },
    additives: [],
  },
  'yog-greek': {
    id: 'yog-greek',
    gtin: '0001112228888',
    name: 'Greek Yogurt',
    brand: 'Pure',
    category: 'Yogurt',
    image: 'https://picsum.photos/seed/greek/640/640',
    nova: 3,
    isOrganic: false,
    nutrition: {
      perServing: {
        energyKcal: 120,
        sugar_g: 4,
        sodium_mg: 70,
        sat_fat_g: 1,
        protein_g: 12,
        fiber_g: 0,
      },
      micros: { calcium_dv: 15 },
      has_probiotics: true,
    },
    additives: [],
  },
};

const SCORES: Record<string, ScoreSummary> = {
  '123': {
    final: 73,
    label: 'Good',
    badges: ['🦴 Strong Bones'],
    breakdown: {
      nutritional: {
        sugar_penalty: 7,
        sodium_penalty: 3,
        satfat_penalty: 2,
        protein_bonus: 5,
        fiber_bonus: 0,
        micros_bonus: 6,
        growth_shield: 4,
        subtotal: 37,
      },
      additives_processing: {
        items: [{ code: 'NaturalFlavor', risk: 'low', penalty: 1 }],
        nova: 4,
        subtotal: 5,
      },
      organic_safety: 7,
      personalization: 5,
      category_bonus: 3,
    },
  },
  'cereal-1': {
    final: 58,
    label: 'Limit',
    badges: ['🌱 Clean Choice'],
    breakdown: {
      nutritional: {
        sugar_penalty: 10,
        sodium_penalty: 6,
        satfat_penalty: 0,
        protein_bonus: 2,
        fiber_bonus: 3,
        micros_bonus: 3,
        growth_shield: 0,
        subtotal: 24,
      },
      additives_processing: {
        items: [{ code: 'BHT', risk: 'moderate', penalty: 6 }],
        nova: 8,
        subtotal: 14,
      },
      organic_safety: 0,
      personalization: 0,
      category_bonus: 2,
    },
  },
  'snack-1': {
    final: 22,
    label: 'Avoid',
    badges: ['⚡ Sugar Spike'],
    breakdown: {
      nutritional: {
        sugar_penalty: 14,
        sodium_penalty: 0,
        satfat_penalty: 0,
        protein_bonus: 0,
        fiber_bonus: 0,
        micros_bonus: 0,
        growth_shield: 0,
        subtotal: 6,
      },
      additives_processing: {
        items: [
          { code: 'Red40', risk: 'high', penalty: 9 },
          { code: 'Yellow5', risk: 'moderate', penalty: 5 },
        ],
        nova: 8,
        subtotal: 22,
      },
      organic_safety: 0,
      personalization: -3,
      category_bonus: 1,
    },
  },
  'yog-plain': {
    final: 86,
    label: 'Great',
    badges: ['🦴 Strong Bones'],
    breakdown: {
      nutritional: {
        sugar_penalty: 3,
        sodium_penalty: 2,
        satfat_penalty: 1,
        protein_bonus: 6,
        fiber_bonus: 0,
        micros_bonus: 5,
        growth_shield: 4,
        subtotal: 44,
      },
      additives_processing: { items: [], nova: 4, subtotal: 4 },
      organic_safety: 6,
      personalization: 2,
      category_bonus: 4,
    },
  },
  'yog-greek': {
    final: 90,
    label: 'Great',
    badges: ['🧠 Brain Booster'],
    breakdown: {
      nutritional: {
        sugar_penalty: 4,
        sodium_penalty: 2,
        satfat_penalty: 1,
        protein_bonus: 8,
        fiber_bonus: 0,
        micros_bonus: 3,
        growth_shield: 3,
        subtotal: 47,
      },
      additives_processing: { items: [], nova: 4, subtotal: 4 },
      organic_safety: 2,
      personalization: 2,
      category_bonus: 4,
    },
  },
};

const SWAPS: Record<string, Swap[]> = {
  '123': [
    {
      id: 'yog-plain',
      name: 'Plain Yogurt Cup',
      brand: 'Meadow',
      score: 86,
      image: PRODUCTS['yog-plain'].image,
    },
    {
      id: 'yog-greek',
      name: 'Greek Yogurt',
      brand: 'Pure',
      score: 90,
      image: PRODUCTS['yog-greek'].image,
    },
  ],
  'snack-1': [
    {
      id: 'yog-plain',
      name: 'Plain Yogurt Cup',
      brand: 'Meadow',
      score: 86,
      image: PRODUCTS['yog-plain'].image,
    },
  ],
  'cereal-1': [
    {
      id: 'yog-greek',
      name: 'Greek Yogurt',
      brand: 'Pure',
      score: 90,
      image: PRODUCTS['yog-greek'].image,
    },
  ],
};

const RECENTS: string[] = ['123', 'cereal-1', 'snack-1'];

// ---------- Public API (mocks) ----------

export async function getProductById(id: string): Promise<{ product: Product }> {
  const product = PRODUCTS[id] ?? PRODUCTS['123'];
  return { product };
}

export async function getProductByBarcode(barcode: string): Promise<{ product: Product }> {
  const entry = Object.values(PRODUCTS).find((p) => p.gtin === barcode) ?? PRODUCTS['123'];
  return { product: entry };
}

export async function getScore(
  productId: string,
  _ageBand?: AgeBand,
  _goals?: string[],
): Promise<ScoreSummary> {
  return SCORES[productId] ?? SCORES['123'];
}

export async function getSwaps(productId: string): Promise<Swap[]> {
  return SWAPS[productId] ?? SWAPS['123'] ?? [];
}

export async function getRecentScans(): Promise<
  (Pick<Product, 'id' | 'name' | 'brand' | 'image'> & { score: number })[]
> {
  return RECENTS.map((id) => ({
    id,
    name: PRODUCTS[id].name,
    brand: PRODUCTS[id].brand,
    image: PRODUCTS[id].image,
    score: SCORES[id].final,
  }));
}

export async function getScanHistory(): Promise<
  (Pick<Product, 'id' | 'name' | 'brand' | 'image' | 'category'> & {
    score: number;
    scannedAt: string;
  })[]
> {
  const now = Date.now();
  return RECENTS.map((id, idx) => ({
    id,
    name: PRODUCTS[id].name,
    brand: PRODUCTS[id].brand,
    image: PRODUCTS[id].image,
    category: PRODUCTS[id].category,
    score: SCORES[id].final,
    scannedAt: new Date(now - idx * 1000 * 60 * 60 * 5).toISOString(),
  }));
}

export async function getTopByCategory(category: Product['category']): Promise<Swap[]> {
  const items = Object.values(PRODUCTS).filter((p) => p.category === category);
  return items
    .map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      score: SCORES[p.id].final,
      image: p.image,
    }))
    .sort((a, b) => b.score - a.score);
}

export async function getWeeklyInsights(): Promise<WeeklyInsights> {
  return {
    avgSugarPerServing_g: [7, 6, 5, 7, 8, 6, 5],
    percentUltraProcessed: 38,
    categoriesScanned: [
      { label: 'Yogurt', value: 6 },
      { label: 'Cereal', value: 4 },
      { label: 'Snacks', value: 5 },
      { label: 'Drinks', value: 2 },
    ],
    coachNote:
      'Nice job reducing sugary snacks. Try swapping one cereal serving for plain yogurt this week to further lower added sugars.',
  };
}
