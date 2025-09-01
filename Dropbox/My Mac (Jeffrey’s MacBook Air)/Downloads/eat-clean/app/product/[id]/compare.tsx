// app/product/[id]/compare.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, View, TouchableOpacity } from 'react-native';

import { useThemeColors } from '../../contexts/ThemeColors';
import Header from '../../../components/Header';
import ThemedText from '../../../components/ThemedText';
import Section from '../../../components/layout/Section';
import ScoreChip from '../../../components/score/ScoreChip';
import {
  getProductById,
  getScore,
  type Product,
  type ScoreSummary,
} from '../../../lib/mocks';

type ProductWithScore = {
  product: Product;
  score: ScoreSummary;
};

export default function ProductCompareScreen() {
  const { id, ids } = useLocalSearchParams<{ id: string; ids?: string }>();
  const router = useRouter();
  const colors = useThemeColors();

  const [products, setProducts] = useState<ProductWithScore[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Parse comparison IDs - either from query param or default set
        const compareIds = ids 
          ? ids.split(',').slice(0, 3) // Max 3 products
          : [id || '123', 'yog-plain', 'yog-greek'];

        // Load products and scores in parallel
        const productPromises = compareIds.map(async (productId) => {
          const [{ product }, score] = await Promise.all([
            getProductById(productId),
            getScore(productId)
          ]);
          return { product, score };
        });

        const loadedProducts = await Promise.all(productPromises);
        setProducts(loadedProducts);
      } catch (error) {
        console.error('Failed to load comparison products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [id, ids]);

  const handleUseBestAlternative = () => {
    // Find product with highest score
    const bestProduct = products.reduce((best, current) => 
      current.score.final > best.score.final ? current : best
    );
    
    if (bestProduct) {
      router.push(`/product/${bestProduct.product.id}`);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 bg-background">
        <Header title="Compare Products" />
        <View className="flex-1 items-center justify-center">
          <ThemedText>Loading comparison...</ThemedText>
        </View>
      </View>
    );
  }

  const bestScore = Math.max(...products.map(p => p.score.final));

  return (
    <View className="flex-1 bg-background">
      <Header title="Compare Products" />
      
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 24 }}>
        <Section title="Product Comparison" titleSize="lg" padding="none">
          
          {/* Product Cards Grid */}
          <View className="flex-row gap-3 mb-6">
            {products.map(({ product, score }) => (
              <View 
                key={product.id} 
                className="flex-1 rounded-xl border border-border bg-secondary p-4"
              >
                {/* Product Image */}
                <View className="mb-3 items-center">
                  <Image
                    source={{ uri: product.image }}
                    className="h-20 w-20 rounded-lg"
                    resizeMode="cover"
                  />
                </View>

                {/* Product Info */}
                <View className="mb-3">
                  <ThemedText className="text-center text-sm font-semibold" numberOfLines={2}>
                    {product.name}
                  </ThemedText>
                  <ThemedText className="text-center text-xs opacity-70 mt-1">
                    {product.brand}
                  </ThemedText>
                </View>

                {/* Score Chip */}
                <View className="mb-4 items-center">
                  <ScoreChip score={score.final} size="sm" />
                </View>

                {/* Nutrition Table */}
                <View className="space-y-2">
                  <View className="flex-row justify-between border-b border-border pb-1">
                    <ThemedText className="text-xs">Calories</ThemedText>
                    <ThemedText className="text-xs font-medium">
                      {product.nutrition.perServing.energyKcal}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row justify-between border-b border-border pb-1">
                    <ThemedText className="text-xs">Sugar</ThemedText>
                    <ThemedText className="text-xs font-medium">
                      {product.nutrition.perServing.sugar_g}g
                    </ThemedText>
                  </View>

                  <View className="flex-row justify-between border-b border-border pb-1">
                    <ThemedText className="text-xs">Sodium</ThemedText>
                    <ThemedText className="text-xs font-medium">
                      {product.nutrition.perServing.sodium_mg}mg
                    </ThemedText>
                  </View>

                  <View className="flex-row justify-between border-b border-border pb-1">
                    <ThemedText className="text-xs">Protein</ThemedText>
                    <ThemedText className="text-xs font-medium">
                      {product.nutrition.perServing.protein_g}g
                    </ThemedText>
                  </View>

                  <View className="flex-row justify-between pt-1">
                    <ThemedText className="text-xs">Additive flags</ThemedText>
                    <ThemedText className="text-xs font-medium">
                      {product.additives.length}
                    </ThemedText>
                  </View>
                </View>
              </View>
            ))}
          </View>

          {/* Summary Stats */}
          <View className="rounded-xl bg-secondary p-4 mb-6">
            <ThemedText className="text-sm font-semibold mb-3">Quick Stats</ThemedText>
            
            <View className="flex-row justify-between mb-2">
              <ThemedText className="text-xs">Best Score</ThemedText>
              <ThemedText className="text-xs font-medium text-green-600">
                {bestScore}/100
              </ThemedText>
            </View>

            <View className="flex-row justify-between mb-2">
              <ThemedText className="text-xs">Products Compared</ThemedText>
              <ThemedText className="text-xs font-medium">
                {products.length}
              </ThemedText>
            </View>

            <View className="flex-row justify-between">
              <ThemedText className="text-xs">Categories</ThemedText>
              <ThemedText className="text-xs font-medium">
                {[...new Set(products.map(p => p.product.category))].join(', ')}
              </ThemedText>
            </View>
          </View>

        </Section>
      </ScrollView>

      {/* Footer CTA */}
      <View className="p-6 border-t border-border bg-secondary">
        <TouchableOpacity
          onPress={handleUseBestAlternative}
          className="rounded-lg bg-primary py-3 px-6 flex-row items-center justify-center"
        >
          <ThemedText 
            className="font-semibold text-center"
            style={{ color: colors.invert }}
          >
            Use Best Alternative
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}
