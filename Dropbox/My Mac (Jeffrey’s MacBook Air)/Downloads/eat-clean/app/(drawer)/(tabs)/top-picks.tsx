import Header from 'components/Header';
import Icon from 'components/Icon';
import ThemedScroller from 'components/ThemeScroller';
import ThemedText from 'components/ThemedText';
import { router } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { View, FlatList, Dimensions } from 'react-native';

import Avatar from '@/components/Avatar';
import { Chip } from '@/components/Chip';
import Section from '@/components/layout/Section';
import { SwapCard } from '@/components/product/SwapCard';
import { getTopByCategory, TOP_PICK_CATEGORIES, TopPickCategory } from '@/lib/api';
import { Product, Swap } from '@/lib/mock';

const { width } = Dimensions.get('window');
const CARD_MARGIN = 8;
const CARDS_PER_ROW = 2;
const CARD_WIDTH = (width - CARD_MARGIN * (CARDS_PER_ROW + 1) - 32) / CARDS_PER_ROW; // 32px for padding

export default function TopPicksScreen() {
  const [selectedCategory, setSelectedCategory] = useState<TopPickCategory>('Yogurt');
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTopProducts();
  }, [selectedCategory]);

  const loadTopProducts = async () => {
    try {
      setLoading(true);
      const products = await getTopByCategory(selectedCategory);
      setTopProducts(products);
    } catch (error) {
      console.error('Error loading top products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryPress = (category: TopPickCategory) => {
    setSelectedCategory(category);
  };

  const handleProductPress = (product: Product) => {
    router.push(`/product/${product.id}`);
  };

  const createSwapFromProduct = (product: Product): Swap => ({
    id: `swap-${product.id}`,
    originalProductId: 'current-product',
    suggestedProductId: product.id,
    reason: `Top-rated ${selectedCategory.toLowerCase()} with excellent health score`,
    improvementType: 'nutrition',
    confidenceScore: (85 + Math.random() * 15) / 100, // 0.85-1.0 confidence
    estimatedSavings: {
      cost: Math.floor(Math.random() * 3) + 1,
      calories: Math.floor(Math.random() * 50) + 20,
    },
  });

  const renderProductCard = ({ item, index }: { item: Product; index: number }) => {
    const swap = createSwapFromProduct(item);
    const isLeftColumn = index % 2 === 0;

    return (
      <View
        style={{
          width: CARD_WIDTH,
          marginLeft: isLeftColumn ? CARD_MARGIN : CARD_MARGIN / 2,
          marginRight: isLeftColumn ? CARD_MARGIN / 2 : CARD_MARGIN,
          marginBottom: CARD_MARGIN,
        }}
      >
        <SwapCard
          swap={swap}
          suggestedProduct={item}
          onPress={() => handleProductPress(item)}
          className="h-full"
        />
      </View>
    );
  };

  if (loading) {
    return (
      <>
        <Header
          title="Top Picks"
          className="bg-secondary"
          leftComponent={
            <Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />
          }
        />
        <View className="flex-1 justify-center items-center">
          <ThemedText className="text-gray-500">Loading top products...</ThemedText>
        </View>
      </>
    );
  }

  return (
    <>
      <Header
        title="Top Picks"
        className="bg-secondary"
        leftComponent={
          <Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />
        }
        rightComponents={[
          <Icon
            key="search"
            name="Search"
            size={24}
            className="text-light-text dark:text-dark-text"
            onPress={() => router.push('/')}
          />,
        ]}
      />

      <ThemedScroller className="flex-1">
        {/* Category Selection */}
        <Section title="Categories" className="mt-4 mb-2">
          <FlatList
            data={TOP_PICK_CATEGORIES}
            renderItem={({ item }) => (
              <Chip
                key={item}
                label={item}
                isSelected={selectedCategory === item}
                onPress={() => handleCategoryPress(item)}
                className="mr-3"
                style={{
                  backgroundColor: selectedCategory === item ? '#10b981' : undefined,
                  borderColor: selectedCategory === item ? '#10b981' : '#d1d5db',
                  borderWidth: 1,
                }}
              />
            )}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-3"
          />
        </Section>

        {/* Top Products Grid */}
        <Section
          title={`Best ${selectedCategory}`}
          subtitle="Top-rated products sorted by health score"
          className="mt-6"
        >
          {topProducts.length === 0 ? (
            <View className="flex-1 justify-center items-center p-6">
              <Icon name="Search" size={48} className="mb-4 opacity-50" />
              <ThemedText className="text-center text-gray-500 mb-2">
                No {selectedCategory.toLowerCase()} products found
              </ThemedText>
              <ThemedText className="text-center text-gray-400 text-sm">
                Try a different category
              </ThemedText>
            </View>
          ) : (
            <FlatList
              data={topProducts}
              renderItem={renderProductCard}
              keyExtractor={(item) => item.id}
              numColumns={CARDS_PER_ROW}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              className="mt-4"
              columnWrapperStyle={{ paddingHorizontal: 0 }}
            />
          )}
        </Section>

        {/* Explanation */}
        <View className="mt-6 mb-8 mx-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <View className="flex-row items-center mb-2">
            <Icon name="Info" size={16} className="mr-2 text-blue-600 dark:text-blue-400" />
            <ThemedText className="font-semibold text-blue-800 dark:text-blue-200">
              How we rank products
            </ThemedText>
          </View>
          <ThemedText className="text-sm text-blue-700 dark:text-blue-300">
            Products are ranked by their health score, which considers nutritional value, ingredient
            quality, and absence of harmful additives.
          </ThemedText>
        </View>
      </ThemedScroller>
    </>
  );
}
