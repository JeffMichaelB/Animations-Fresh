/**
 * Mock data structures for development and testing
 */

export interface Product {
  id: string;
  name: string;
  brand: string;
  barcode?: string;
  calories: number;
  servingSize: string;
  nutrition: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
  };
  healthScore: number;
  category: string;
  isOrganic: boolean;
  imageUrl?: string;
}

export interface Score {
  id: string;
  productId: string;
  overallScore: number;
  nutritionScore: number;
  ingredientScore: number;
  processingScore: number;
  environmentalScore: number;
  lastUpdated: string;
  factors: {
    positive: string[];
    negative: string[];
  };
}

export interface Swap {
  id: string;
  originalProductId: string;
  suggestedProductId: string;
  reason: string;
  improvementType: 'nutrition' | 'ingredient' | 'environmental' | 'cost';
  confidenceScore: number;
  estimatedSavings?: {
    calories?: number;
    sugar?: number;
    sodium?: number;
    cost?: number;
  };
}

// Mock Products
export const mockProducts: Product[] = [
  {
    id: 'prod-001',
    name: 'Organic Whole Wheat Bread',
    brand: "Nature's Best",
    barcode: '1234567890123',
    calories: 80,
    servingSize: '1 slice (28g)',
    nutrition: {
      protein: 4,
      carbs: 15,
      fat: 1.5,
      fiber: 3,
      sugar: 2,
      sodium: 150,
    },
    healthScore: 85,
    category: 'Bakery',
    isOrganic: true,
    imageUrl: 'https://example.com/bread.jpg',
  },
  {
    id: 'prod-002',
    name: 'Regular White Bread',
    brand: 'Generic Brand',
    barcode: '1234567890124',
    calories: 70,
    servingSize: '1 slice (25g)',
    nutrition: {
      protein: 2,
      carbs: 13,
      fat: 1,
      fiber: 1,
      sugar: 3,
      sodium: 170,
    },
    healthScore: 45,
    category: 'Bakery',
    isOrganic: false,
  },
  {
    id: 'prod-003',
    name: 'Greek Yogurt Plain',
    brand: 'Mountain Valley',
    barcode: '1234567890125',
    calories: 100,
    servingSize: '1 cup (170g)',
    nutrition: {
      protein: 17,
      carbs: 6,
      fat: 0,
      fiber: 0,
      sugar: 6,
      sodium: 60,
    },
    healthScore: 92,
    category: 'Dairy',
    isOrganic: false,
    imageUrl: 'https://example.com/yogurt.jpg',
  },
];

// Mock Scores
export const mockScores: Score[] = [
  {
    id: 'score-001',
    productId: 'prod-001',
    overallScore: 85,
    nutritionScore: 88,
    ingredientScore: 90,
    processingScore: 80,
    environmentalScore: 82,
    lastUpdated: '2024-01-15T10:30:00Z',
    factors: {
      positive: ['High fiber', 'Organic ingredients', 'No artificial preservatives'],
      negative: ['Contains gluten', 'Higher sodium content'],
    },
  },
  {
    id: 'score-002',
    productId: 'prod-002',
    overallScore: 45,
    nutritionScore: 40,
    ingredientScore: 35,
    processingScore: 50,
    environmentalScore: 55,
    lastUpdated: '2024-01-15T10:30:00Z',
    factors: {
      positive: ['Low cost', 'Widely available'],
      negative: ['Highly processed', 'Added sugar', 'Low fiber', 'Artificial preservatives'],
    },
  },
  {
    id: 'score-003',
    productId: 'prod-003',
    overallScore: 92,
    nutritionScore: 95,
    ingredientScore: 88,
    processingScore: 90,
    environmentalScore: 85,
    lastUpdated: '2024-01-15T10:30:00Z',
    factors: {
      positive: ['High protein', 'Probiotics', 'Low sugar', 'Minimal processing'],
      negative: ['Dairy product', 'Requires refrigeration'],
    },
  },
];

// Mock Swaps
export const mockSwaps: Swap[] = [
  {
    id: 'swap-001',
    originalProductId: 'prod-002',
    suggestedProductId: 'prod-001',
    reason: 'Higher fiber content and organic ingredients make this a healthier choice',
    improvementType: 'nutrition',
    confidenceScore: 0.92,
    estimatedSavings: {
      calories: -10,
      sugar: 1,
      sodium: 20,
    },
  },
  {
    id: 'swap-002',
    originalProductId: 'prod-002',
    suggestedProductId: 'prod-003',
    reason: 'Significantly higher protein content and probiotics for gut health',
    improvementType: 'nutrition',
    confidenceScore: 0.88,
    estimatedSavings: {
      calories: -30,
      sugar: 3,
      sodium: 110,
    },
  },
];

// Helper functions for getting mock data
export function getMockProduct(id: string): Product | undefined {
  return mockProducts.find((product) => product.id === id);
}

export function getMockScore(productId: string): Score | undefined {
  return mockScores.find((score) => score.productId === productId);
}

export function getMockSwaps(productId: string): Swap[] {
  return mockSwaps.filter((swap) => swap.originalProductId === productId);
}

export function getAllMockProducts(): Product[] {
  return mockProducts;
}

export function getAllMockScores(): Score[] {
  return mockScores;
}

export function getAllMockSwaps(): Swap[] {
  return mockSwaps;
}
