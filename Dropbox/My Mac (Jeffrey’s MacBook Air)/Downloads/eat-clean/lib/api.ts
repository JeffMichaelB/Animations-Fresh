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
      product.category.toLowerCase().includes(lowerQuery)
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
  preferences: Partial<UserPreferences>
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
