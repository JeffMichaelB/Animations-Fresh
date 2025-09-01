import { router, useLocalSearchParams } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, ScrollView } from 'react-native';

import { Button } from '@/components/Button';
import Header from '@/components/Header';
import Icon from '@/components/Icon';
import ThemedScroller from '@/components/ThemeScroller';
import ThemedText from '@/components/ThemedText';
import Section from '@/components/layout/Section';

interface ParsedData {
  nutrition: {
    calories: string;
    totalFat: string;
    saturatedFat: string;
    transFat: string;
    cholesterol: string;
    sodium: string;
    totalCarbs: string;
    dietaryFiber: string;
    sugars: string;
    protein: string;
    vitaminD: string;
    calcium: string;
    iron: string;
    potassium: string;
  };
  ingredients: string[];
  servingSize: string;
  servingsPerContainer: string;
  confidence: number;
}

export default function ReviewScreen() {
  const params = useLocalSearchParams();
  const { imageUri, source } = params;
  const [loading, setLoading] = useState(true);
  const [parsedData, setParsedData] = useState<ParsedData | null>(null);

  // Mock OCR parsing simulation
  useEffect(() => {
    simulateOCRProcessing();
  }, []);

  const simulateOCRProcessing = async () => {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock parsed data
    const mockData: ParsedData = {
      nutrition: {
        calories: '150',
        totalFat: '8g',
        saturatedFat: '3g',
        transFat: '0g',
        cholesterol: '5mg',
        sodium: '470mg',
        totalCarbs: '18g',
        dietaryFiber: '3g',
        sugars: '2g',
        protein: '5g',
        vitaminD: '0mcg',
        calcium: '150mg',
        iron: '1.8mg',
        potassium: '240mg',
      },
      ingredients: [
        'Whole grain wheat flour',
        'Water',
        'High fructose corn syrup',
        'Wheat gluten',
        'Yeast',
        'Salt',
        'Soybean oil',
        'Calcium sulfate',
        'Monoglycerides',
        'DATEM',
        'Calcium propionate',
        'Grain vinegar',
        'Citric acid',
        'Potassium iodate',
        'Enzyme',
      ],
      servingSize: '2 slices (57g)',
      servingsPerContainer: '11',
      confidence: 87,
    };

    setParsedData(mockData);
    setLoading(false);
  };

  const handleContinue = () => {
    // Navigate to product detail page with mock product ID
    router.push('/product/123');
  };

  const handleRetake = () => {
    router.back();
  };

  const handleEdit = (field: string) => {
    // TODO: Implement field editing functionality
    console.log('Edit field:', field);
  };

  const renderNutritionItem = (label: string, value: string, key: string) => (
    <TouchableOpacity
      key={key}
      onPress={() => handleEdit(key)}
      className="flex-row justify-between items-center py-2 border-b border-border"
    >
      <ThemedText className="text-base">{label}</ThemedText>
      <View className="flex-row items-center">
        <ThemedText className="text-base font-medium mr-2">{value}</ThemedText>
        <Icon name="Edit2" size={14} className="opacity-40" />
      </View>
    </TouchableOpacity>
  );

  const renderIngredientChip = (ingredient: string, index: number) => (
    <TouchableOpacity
      key={index}
      onPress={() => handleEdit(`ingredient-${index}`)}
      className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full mr-2 mb-2"
    >
      <ThemedText className="text-sm">{ingredient}</ThemedText>
    </TouchableOpacity>
  );

  return (
    <>
      <Header
        title="Review & Verify"
        className="bg-secondary"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <Icon name="ArrowLeft" size={24} className="text-light-text dark:text-dark-text" />
          </TouchableOpacity>
        }
      />

      <ThemedScroller className="flex-1">
        <View className="px-4 py-6">
          {/* Image Preview */}
          <View className="mb-6">
            <View className="rounded-lg overflow-hidden border border-border">
              <Image
                source={{ uri: imageUri as string }}
                className="w-full h-40"
                resizeMode="contain"
              />
            </View>
          </View>

          {loading ? (
            /* Loading State */
            <View className="flex-1 justify-center items-center py-12">
              <View className="items-center">
                <Icon name="Zap" size={48} className="mb-4 text-amber-500" />
                <ThemedText className="text-lg font-semibold mb-2">Processing Image...</ThemedText>
                <ThemedText className="text-gray-500 text-center">
                  Extracting nutrition facts and ingredients using OCR
                </ThemedText>
              </View>
            </View>
          ) : parsedData ? (
            <>
              {/* Confidence Score */}
              <View className="mb-6 bg-green-50 dark:bg-green-900/20 p-4 rounded-xl">
                <View className="flex-row items-center">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="mr-3 text-green-600 dark:text-green-400"
                  />
                  <View className="flex-1">
                    <ThemedText className="font-semibold text-green-800 dark:text-green-200">
                      Processing Complete
                    </ThemedText>
                    <ThemedText className="text-sm text-green-700 dark:text-green-300">
                      {parsedData.confidence}% confidence • Tap any field to edit
                    </ThemedText>
                  </View>
                </View>
              </View>

              {/* Serving Information */}
              <Section title="Serving Information" className="mb-6">
                <View className="bg-secondary rounded-lg p-4">
                  {renderNutritionItem('Serving Size', parsedData.servingSize, 'servingSize')}
                  {renderNutritionItem(
                    'Servings Per Container',
                    parsedData.servingsPerContainer,
                    'servingsPerContainer',
                  )}
                </View>
              </Section>

              {/* Nutrition Facts */}
              <Section title="Nutrition Facts" className="mb-6">
                <View className="bg-secondary rounded-lg p-4">
                  {renderNutritionItem('Calories', parsedData.nutrition.calories, 'calories')}
                  {renderNutritionItem('Total Fat', parsedData.nutrition.totalFat, 'totalFat')}
                  {renderNutritionItem(
                    'Saturated Fat',
                    parsedData.nutrition.saturatedFat,
                    'saturatedFat',
                  )}
                  {renderNutritionItem('Trans Fat', parsedData.nutrition.transFat, 'transFat')}
                  {renderNutritionItem(
                    'Cholesterol',
                    parsedData.nutrition.cholesterol,
                    'cholesterol',
                  )}
                  {renderNutritionItem('Sodium', parsedData.nutrition.sodium, 'sodium')}
                  {renderNutritionItem(
                    'Total Carbohydrates',
                    parsedData.nutrition.totalCarbs,
                    'totalCarbs',
                  )}
                  {renderNutritionItem(
                    'Dietary Fiber',
                    parsedData.nutrition.dietaryFiber,
                    'dietaryFiber',
                  )}
                  {renderNutritionItem('Sugars', parsedData.nutrition.sugars, 'sugars')}
                  {renderNutritionItem('Protein', parsedData.nutrition.protein, 'protein')}
                  {renderNutritionItem('Vitamin D', parsedData.nutrition.vitaminD, 'vitaminD')}
                  {renderNutritionItem('Calcium', parsedData.nutrition.calcium, 'calcium')}
                  {renderNutritionItem('Iron', parsedData.nutrition.iron, 'iron')}
                  {renderNutritionItem('Potassium', parsedData.nutrition.potassium, 'potassium')}
                </View>
              </Section>

              {/* Ingredients */}
              <Section title="Ingredients" className="mb-6">
                <View className="bg-secondary rounded-lg p-4">
                  <ThemedText className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    Listed in order of predominance
                  </ThemedText>
                  <View className="flex-row flex-wrap">
                    {parsedData.ingredients.map(renderIngredientChip)}
                  </View>
                </View>
              </Section>

              {/* Action Buttons */}
              <View className="flex-row gap-4 mt-6">
                <Button
                  title="Retake Photo"
                  iconStart="Camera"
                  variant="outline"
                  className="flex-1"
                  onPress={handleRetake}
                />
                <Button
                  title="Continue"
                  iconStart="ArrowRight"
                  variant="primary"
                  className="flex-1"
                  onPress={handleContinue}
                />
              </View>

              {/* Info Note */}
              <View className="mt-6 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
                <View className="flex-row items-start">
                  <Icon
                    name="Info"
                    size={16}
                    className="mr-2 mt-0.5 text-blue-600 dark:text-blue-400"
                  />
                  <View className="flex-1">
                    <ThemedText className="text-sm text-blue-700 dark:text-blue-300">
                      This information will be used to calculate the product's health score and
                      provide personalized recommendations.
                    </ThemedText>
                  </View>
                </View>
              </View>
            </>
          ) : (
            /* Error State */
            <View className="flex-1 justify-center items-center py-12">
              <View className="items-center">
                <Icon name="AlertCircle" size={48} className="mb-4 text-red-500" />
                <ThemedText className="text-lg font-semibold mb-2">Processing Failed</ThemedText>
                <ThemedText className="text-gray-500 text-center mb-6">
                  Unable to extract text from the image. Please try again with a clearer photo.
                </ThemedText>
                <Button
                  title="Try Again"
                  iconStart="RotateCcw"
                  variant="primary"
                  onPress={handleRetake}
                />
              </View>
            </View>
          )}
        </View>
      </ThemedScroller>
    </>
  );
}
