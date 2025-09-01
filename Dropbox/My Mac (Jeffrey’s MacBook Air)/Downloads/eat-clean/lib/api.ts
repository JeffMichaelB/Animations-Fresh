/**
 * API layer that currently returns mock data
 * This will be replaced with real API calls in the future
 */

import {
  Product,
  Score,
  Swap,
  getMockProduct,
  getMockScore,
  getMockSwaps,
  getAllMockProducts,
  getAllMockScores,
  getAllMockSwaps,
} from './mock';

// Simulate network delay for more realistic testing
const MOCK_DELAY = 300;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Product API
export async function fetchProduct(id: string): Promise<Product | null> {
  await delay(MOCK_DELAY);
  return getMockProduct(id) || null;
}

export async function fetchProducts(): Promise<Product[]> {
  await delay(MOCK_DELAY);
  return getAllMockProducts();
}

export async function searchProducts(query: string): Promise<Product[]> {
  await delay(MOCK_DELAY);
  const products = getAllMockProducts();
  const lowerQuery = query.toLowerCase();

  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery),
  );
}

export async function fetchProductByBarcode(barcode: string): Promise<Product | null> {
  await delay(MOCK_DELAY);
  const products = getAllMockProducts();
  return products.find((product) => product.barcode === barcode) || null;
}

// Score API
export async function fetchScore(productId: string): Promise<Score | null> {
  await delay(MOCK_DELAY);
  return getMockScore(productId) || null;
}

export async function fetchScores(): Promise<Score[]> {
  await delay(MOCK_DELAY);
  return getAllMockScores();
}

// Swap API
export async function fetchSwaps(productId: string): Promise<Swap[]> {
  await delay(MOCK_DELAY);
  return getMockSwaps(productId);
}

export async function fetchAllSwaps(): Promise<Swap[]> {
  await delay(MOCK_DELAY);
  return getAllMockSwaps();
}

// Analysis API
export async function analyzeProduct(productId: string): Promise<{
  product: Product | null;
  score: Score | null;
  swaps: Swap[];
}> {
  await delay(MOCK_DELAY);

  const product = getMockProduct(productId);
  const score = getMockScore(productId);
  const swaps = getMockSwaps(productId);

  return {
    product: product || null,
    score: score || null,
    swaps,
  };
}

// User preferences (for future use)
export interface UserPreferences {
  dietaryRestrictions: string[];
  allergies: string[];
  preferOrganic: boolean;
  maxBudget?: number;
  healthGoals: string[];
}

export async function fetchUserPreferences(): Promise<UserPreferences> {
  await delay(MOCK_DELAY);
  // Return default preferences for mock
  return {
    dietaryRestrictions: [],
    allergies: [],
    preferOrganic: false,
    healthGoals: ['general_health'],
  };
}

export async function updateUserPreferences(
  preferences: Partial<UserPreferences>,
): Promise<UserPreferences> {
  await delay(MOCK_DELAY);
  // In real implementation, this would update the user's preferences
  // For now, just return the updated preferences
  const current = await fetchUserPreferences();
  return { ...current, ...preferences };
}

// Health tracking (for future use)
export interface HealthMetric {
  id: string;
  type: 'weight' | 'blood_pressure' | 'glucose' | 'steps' | 'sleep';
  value: number;
  unit: string;
  timestamp: string;
  source: 'manual' | 'device';
}

export async function fetchHealthMetrics(type?: string): Promise<HealthMetric[]> {
  await delay(MOCK_DELAY);
  // Return empty array for mock - will be populated with real data later
  return [];
}

export async function addHealthMetric(metric: Omit<HealthMetric, 'id'>): Promise<HealthMetric> {
  await delay(MOCK_DELAY);
  // In real implementation, this would save to backend
  return {
    id: `metric-${Date.now()}`,
    ...metric,
  };
}

// Scan history (for Scan Hub)
export async function getRecentScans(): Promise<Product[]> {
  await delay(MOCK_DELAY);
  // Return the first 5 products as recently scanned items
  const allProducts = getAllMockProducts();
  return allProducts.slice(0, 5);
}

// Scan history interface for History tab
export interface ScanHistoryItem {
  id: string;
  product: Product;
  scannedAt: string;
  scanMethod: 'barcode' | 'photo' | 'search';
}

export async function getScanHistory(): Promise<ScanHistoryItem[]> {
  await delay(MOCK_DELAY);
  const allProducts = getAllMockProducts();

  // Create scan history with timestamps and methods
  const scanHistory: ScanHistoryItem[] = allProducts.map((product, index) => ({
    id: `scan-${product.id}-${index}`,
    product,
    scannedAt: new Date(Date.now() - index * 2 * 24 * 60 * 60 * 1000).toISOString(), // Each item 2 days apart
    scanMethod: ['barcode', 'photo', 'search'][index % 3] as 'barcode' | 'photo' | 'search',
  }));

  // Add some duplicate scans of popular products with different timestamps
  const popularProducts = allProducts.slice(0, 2);
  popularProducts.forEach((product, index) => {
    scanHistory.push({
      id: `scan-${product.id}-duplicate-${index}`,
      product,
      scannedAt: new Date(Date.now() - index * 1 * 24 * 60 * 60 * 1000).toISOString(), // Recent scans
      scanMethod: 'barcode',
    });
  });

  // Sort by most recent first
  return scanHistory.sort(
    (a, b) => new Date(b.scannedAt).getTime() - new Date(a.scannedAt).getTime(),
  );
}

// Top picks by category interface
export interface CategoryLeaderboard {
  category: string;
  products: Product[];
}

// Categories for Top Picks
export const TOP_PICK_CATEGORIES = ['Yogurt', 'Cereal', 'Snacks', 'Drinks'] as const;

export type TopPickCategory = (typeof TOP_PICK_CATEGORIES)[number];

export async function getTopByCategory(category: TopPickCategory): Promise<Product[]> {
  await delay(MOCK_DELAY);
  const allProducts = getAllMockProducts();

  // Filter products by category (case-insensitive partial match)
  const categoryProducts = allProducts.filter(
    (product) =>
      product.category.toLowerCase().includes(category.toLowerCase()) ||
      product.name.toLowerCase().includes(category.toLowerCase()),
  );

  // If we don't have enough products for this category, create some mock variations
  if (categoryProducts.length < 6) {
    const baseProducts = categoryProducts.length > 0 ? categoryProducts : [allProducts[0]];
    const mockVariations: Product[] = [];

    for (let i = 0; i < 8; i++) {
      const baseProduct = baseProducts[i % baseProducts.length];
      const variation: Product = {
        ...baseProduct,
        id: `${category.toLowerCase()}-${i + 1}`,
        name: `${getCategoryProductName(category, i)} ${category}`,
        brand: getCategoryBrand(i),
        category,
        healthScore: Math.floor(Math.random() * 40) + 60, // Score between 60-100 for top picks
        imageUrl: baseProduct.imageUrl,
      };
      mockVariations.push(variation);
    }

    // Sort by health score descending
    return mockVariations.sort((a, b) => b.healthScore - a.healthScore);
  }

  // Sort existing products by health score descending
  return categoryProducts.sort((a, b) => b.healthScore - a.healthScore);
}

function getCategoryProductName(category: TopPickCategory, index: number): string {
  const productNames = {
    Yogurt: [
      'Greek',
      'Organic',
      'Plant-Based',
      'Probiotic',
      'Low-Fat',
      'Vanilla',
      'Strawberry',
      'Blueberry',
    ],
    Cereal: [
      'Whole Grain',
      'Organic',
      'High Fiber',
      'Protein',
      'Granola',
      'Muesli',
      'Steel Cut',
      'Ancient Grain',
    ],
    Snacks: [
      'Organic',
      'Protein',
      'Whole Grain',
      'Baked',
      'Raw',
      'Superfood',
      'Keto',
      'Plant-Based',
    ],
    Drinks: [
      'Organic',
      'Cold-Pressed',
      'Kombucha',
      'Plant-Based',
      'Protein',
      'Green',
      'Antioxidant',
      'Electrolyte',
    ],
  };

  return productNames[category][index % productNames[category].length];
}

function getCategoryBrand(index: number): string {
  const brands = [
    'Whole Foods',
    'Organic Valley',
    'Simply Organic',
    "Nature's Path",
    'Clif Bar',
    'KIND',
    "Annie's",
    'Blue Diamond',
  ];
  return brands[index % brands.length];
}

// Weekly insights interface for Insights tab
export interface WeeklyInsights {
  avgSugarPerServing: {
    weeklyData: number[]; // 7 days of average sugar per serving (grams)
    currentWeekAvg: number;
    previousWeekAvg: number;
    trend: 'up' | 'down' | 'stable';
  };
  ultraProcessedPercentage: {
    percentage: number; // 0-100
    totalProducts: number;
    ultraProcessedCount: number;
    trend: 'up' | 'down' | 'stable';
  };
  categoriesScanned: {
    categories: string[];
    scanCounts: number[];
    totalScans: number;
    mostScannedCategory: string;
  };
  coachNote: {
    title: string;
    message: string;
    type: 'positive' | 'neutral' | 'improvement';
  };
}

export async function getWeeklyInsights(): Promise<WeeklyInsights> {
  await delay(MOCK_DELAY);

  // Mock data for last 7 days of sugar intake (grams per serving)
  const sugarData = [12, 8, 15, 6, 11, 9, 7]; // Generally trending down
  const currentWeekAvg = sugarData.reduce((sum, val) => sum + val, 0) / sugarData.length;
  const previousWeekAvg = 13.2; // Previous week was higher

  // Mock ultra-processed percentage
  const totalProducts = 47;
  const ultraProcessedCount = 12;
  const ultraProcessedPercentage = (ultraProcessedCount / totalProducts) * 100;

  // Mock category scan data
  const categories = ['Snacks', 'Drinks', 'Cereal', 'Yogurt', 'Bread', 'Sauces'];
  const scanCounts = [15, 12, 8, 7, 3, 2]; // Snacks and drinks are most scanned
  const totalScans = scanCounts.reduce((sum, count) => sum + count, 0);

  return {
    avgSugarPerServing: {
      weeklyData: sugarData,
      currentWeekAvg: Math.round(currentWeekAvg * 10) / 10,
      previousWeekAvg,
      trend:
        currentWeekAvg < previousWeekAvg
          ? 'down'
          : currentWeekAvg > previousWeekAvg
            ? 'up'
            : 'stable',
    },
    ultraProcessedPercentage: {
      percentage: Math.round(ultraProcessedPercentage),
      totalProducts,
      ultraProcessedCount,
      trend:
        ultraProcessedPercentage < 30 ? 'down' : ultraProcessedPercentage > 40 ? 'up' : 'stable',
    },
    categoriesScanned: {
      categories,
      scanCounts,
      totalScans,
      mostScannedCategory: categories[0],
    },
    coachNote: {
      title: 'Great progress this week!',
      message:
        "Your sugar intake has decreased by 18% compared to last week. You're making excellent choices by scanning more whole foods and avoiding ultra-processed options. Keep focusing on reading labels - it's clearly working!",
      type: 'positive',
    },
  };
}
