import React, { useState, useEffect } from 'react';
import { View, Image, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import ThemedText from '@/components/ThemedText';
import Header from '@/components/Header';
import Icon from '@/components/Icon';
import Section from '@/components/layout/Section';
import { ScoreChip } from '@/components/score/ScoreChip';
import { BadgeRow, generateHealthBenefits } from '@/components/product/BadgeRow';
import { AdditiveList, generateMockAdditives } from '@/components/product/RiskRow';
import { SwapList } from '@/components/product/SwapCard';
import ThemeTabs from '@/components/ThemeTabs';
import ThemedScroller from '@/components/ThemeScroller';
import ProgressBar from '@/components/ProgressBar';
import { analyzeProduct, fetchProducts } from '@/lib/api';
import { Product, Score, Swap } from '@/lib/mock';

interface TabData {
  name: string;
  content: React.ReactNode;
}

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [score, setScore] = useState<Score | null>(null);
  const [swaps, setSwaps] = useState<Swap[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    if (id) {
      loadProductData(id);
    }
  }, [id]);

  const loadProductData = async (productId: string) => {
    try {
      setLoading(true);
      const [analysisResult, products] = await Promise.all([
        analyzeProduct(productId),
        fetchProducts()
      ]);
      
      setProduct(analysisResult.product);
      setScore(analysisResult.score);
      setSwaps(analysisResult.swaps);
      setAllProducts(products);
    } catch (error) {
      console.error('Error loading product:', error);
      Alert.alert('Error', 'Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleSwapProduct = (swap: Swap, suggestedProduct: Product) => {
    Alert.alert(
      'Switch Products?',
      `Replace with ${suggestedProduct.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Switch', 
          onPress: () => {
            router.push(`/product/${suggestedProduct.id}`);
          }
        }
      ]
    );
  };

  const handleProductPress = (pressedProduct: Product) => {
    router.push(`/product/${pressedProduct.id}`);
  };

        if (loading) {
    return (
      <>
        <Header
          title="Product Details"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()} className="p-2">
              <Icon name="ArrowLeft" size={20} />
            </TouchableOpacity>
          }
        />
        <View className="flex-1 justify-center items-center">
          <ThemedText className="text-gray-500">Loading product...</ThemedText>
        </View>
      </>
    );
  }

  if (!product || !score) {
    return (
      <>
        <Header
          title="Product Details"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()} className="p-2">
              <Icon name="ArrowLeft" size={20} />
            </TouchableOpacity>
          }
        />
        <View className="flex-1 justify-center items-center p-6">
          <ThemedText className="text-center text-gray-500">
            Product not found
          </ThemedText>
        </View>
      </>
    );
  }

  const healthBenefits = generateHealthBenefits(
    product.nutrition.protein,
    product.nutrition.fiber,
    product.isOrganic,
    product.healthScore
  );

  const additives = generateMockAdditives(product.healthScore);

  const tabs: TabData[] = [
    {
      name: 'Nutrition',
      content: (
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          {/* Health Benefits */}
          <Section title="Health Benefits" titleSize="lg" className="mb-6">
            <BadgeRow benefits={healthBenefits} />
          </Section>

          {/* Nutrition Facts */}
          <Section title="Nutrition Facts" titleSize="lg" className="mb-4">
            <View className="bg-background border border-border rounded-lg p-4 gap-3">
              <View className="flex-row justify-between items-center">
                <ThemedText className="font-medium">Calories</ThemedText>
                <ThemedText className="font-semibold">{product.calories}</ThemedText>
              </View>
              <ProgressBar 
                percentage={Math.min(product.calories / 2000, 1) * 100} 
                fillColor="#f59e0b" 
                height={4}
              />
              
              <View className="flex-row justify-between items-center">
                <ThemedText className="font-medium">Protein</ThemedText>
                <ThemedText className="font-semibold">{product.nutrition.protein}g</ThemedText>
              </View>
              <ProgressBar 
                percentage={Math.min(product.nutrition.protein / 50, 1) * 100} 
                fillColor="#10b981" 
                height={4}
              />
              
              <View className="flex-row justify-between items-center">
                <ThemedText className="font-medium">Carbohydrates</ThemedText>
                <ThemedText className="font-semibold">{product.nutrition.carbs}g</ThemedText>
              </View>
              <ProgressBar 
                percentage={Math.min(product.nutrition.carbs / 300, 1) * 100} 
                fillColor="#06b6d4" 
                height={4}
              />
              
              <View className="flex-row justify-between items-center">
                <ThemedText className="font-medium">Fat</ThemedText>
                <ThemedText className="font-semibold">{product.nutrition.fat}g</ThemedText>
              </View>
              <ProgressBar 
                percentage={Math.min(product.nutrition.fat / 65, 1) * 100} 
                fillColor="#f97316" 
                height={4}
              />
              
              <View className="flex-row justify-between items-center">
                <ThemedText className="font-medium">Fiber</ThemedText>
                <ThemedText className="font-semibold">{product.nutrition.fiber}g</ThemedText>
              </View>
              <ProgressBar 
                percentage={Math.min(product.nutrition.fiber / 25, 1) * 100} 
                fillColor="#8b5cf6" 
                height={4}
              />
              
              <View className="flex-row justify-between items-center">
                <ThemedText className="font-medium">Sugar</ThemedText>
                <ThemedText className="font-semibold">{product.nutrition.sugar}g</ThemedText>
              </View>
              <ProgressBar 
                percentage={Math.min(product.nutrition.sugar / 50, 1) * 100} 
                fillColor="#ef4444" 
                height={4}
              />
              
              <View className="flex-row justify-between items-center">
                <ThemedText className="font-medium">Sodium</ThemedText>
                <ThemedText className="font-semibold">{product.nutrition.sodium}mg</ThemedText>
              </View>
              <ProgressBar 
                percentage={Math.min(product.nutrition.sodium / 2300, 1) * 100} 
                fillColor="#dc2626" 
                height={4}
              />
            </View>
          </Section>
        </ScrollView>
      )
    },
    {
      name: 'Additives',
      content: (
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          <Section title="Ingredients Analysis" titleSize="lg" className="mb-4">
            <AdditiveList 
              additives={additives}
              onAdditivePress={(additive) => {
                Alert.alert(
                  additive.name,
                  additive.description || 'No additional information available.'
                );
              }}
            />
          </Section>
        </ScrollView>
      )
    },
    {
      name: 'Organic/Safety',
      content: (
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          <Section title="Organic & Safety" titleSize="lg" className="mb-4">
            <View className="gap-4">
              <View className="bg-background border border-border rounded-lg p-4">
                <View className="flex-row items-center justify-between mb-3">
                  <ThemedText className="text-lg font-semibold">Organic Status</ThemedText>
                  <View className={`px-3 py-1 rounded-full ${product.isOrganic ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <ThemedText className={`text-sm font-medium ${product.isOrganic ? 'text-green-800' : 'text-gray-600'}`}>
                      {product.isOrganic ? 'Certified Organic' : 'Conventional'}
                    </ThemedText>
                  </View>
                </View>
                <ThemedText className="text-gray-600 dark:text-gray-400">
                  {product.isOrganic 
                    ? 'This product meets USDA organic standards and is free from synthetic pesticides and fertilizers.'
                    : 'This product may contain conventional farming ingredients.'
                  }
                </ThemedText>
              </View>

              <View className="bg-background border border-border rounded-lg p-4">
                <ThemedText className="text-lg font-semibold mb-3">Safety Factors</ThemedText>
                <View className="gap-3">
                  {score.factors.positive.map((factor, index) => (
                    <View key={index} className="flex-row items-center">
                      <View className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                      <ThemedText className="text-green-700 dark:text-green-400">{factor}</ThemedText>
                    </View>
                  ))}
                  {score.factors.negative.map((factor, index) => (
                    <View key={index} className="flex-row items-center">
                      <View className="w-2 h-2 bg-red-500 rounded-full mr-3" />
                      <ThemedText className="text-red-700 dark:text-red-400">{factor}</ThemedText>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </Section>
        </ScrollView>
      )
    },
    {
      name: 'Swaps',
      content: (
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          <Section title="Better Alternatives" titleSize="lg" className="mb-4">
            <SwapList
              swaps={swaps}
              products={allProducts}
              onSwapPress={handleSwapProduct}
              onProductPress={handleProductPress}
            />
          </Section>
        </ScrollView>
      )
    }
  ];

  return (
    <>
      <Header
        title="Product Details"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()} className="p-2">
            <Icon name="ArrowLeft" size={20} />
          </TouchableOpacity>
        }
        rightComponents={[
          <TouchableOpacity key="heart" className="p-2">
            <Icon name="Heart" size={20} />
          </TouchableOpacity>
        ]}
      />
      
      <ThemedScroller className="flex-1 bg-background">
        {/* Product Header */}
        <View className="p-4">
          <View className="flex-row gap-4 mb-4">
            <Image
              source={
                product.imageUrl 
                  ? { uri: product.imageUrl }
                  : require('@/assets/img/service-1.jpg')
              }
              className="w-24 h-24 rounded-xl"
              resizeMode="cover"
            />
            <View className="flex-1">
              <ThemedText className="text-xl font-bold mb-1">
                {product.name}
              </ThemedText>
              <ThemedText className="text-gray-600 dark:text-gray-400 mb-2">
                {product.brand} • {product.category}
              </ThemedText>
              <ScoreChip score={product.healthScore} />
            </View>
          </View>

          {/* Why it matters */}
          <Section title="Why it matters" titleSize="lg" className="mb-4">
            <ThemedText className="text-gray-700 dark:text-gray-300">
              {score.factors.positive.length > 0 
                ? `This product scores well due to: ${score.factors.positive.join(', ').toLowerCase()}.`
                : 'This product has room for improvement.'
              }
              {score.factors.negative.length > 0 
                ? ` Areas of concern include: ${score.factors.negative.join(', ').toLowerCase()}.`
                : ''
              }
            </ThemedText>
          </Section>
        </View>

        {/* Tabs */}
        <View className="flex-1">
          <ThemeTabs scrollEnabled={false}>
            {tabs.map((tab, index) => (
              <View key={index} style={{ display: activeTab === index ? 'flex' : 'none', flex: 1 }}>
                {tab.content}
              </View>
            ))}
          </ThemeTabs>
          
          {/* Tab Headers */}
          <View className="flex-row bg-secondary border-t border-border">
            {tabs.map((tab, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveTab(index)}
                className={`flex-1 py-4 items-center ${
                  activeTab === index ? 'bg-background' : ''
                }`}
              >
                <ThemedText 
                  className={`font-medium ${
                    activeTab === index ? 'text-primary' : 'text-gray-500'
                  }`}
                >
                  {tab.name}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ThemedScroller>
    </>
  );
}
