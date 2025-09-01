import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import ThemedText from '@/components/ThemedText';
import Icon from '@/components/Icon';
import { ScoreChip } from '@/components/score/ScoreChip';
import { Product, Swap } from '@/lib/mock';
import Card from '@/components/Card';

interface SwapCardProps {
  swap: Swap;
  suggestedProduct?: Product;
  onPress?: () => void;
  onSwapPress?: () => void;
  className?: string;
}

export const SwapCard: React.FC<SwapCardProps> = ({ 
  swap, 
  suggestedProduct,
  onPress, 
  onSwapPress,
  className = '' 
}) => {
  const getImprovementIcon = (type: string) => {
    switch (type) {
      case 'nutrition':
        return 'Apple';
      case 'ingredient':
        return 'Leaf';
      case 'environmental':
        return 'Globe';
      case 'cost':
        return 'DollarSign';
      default:
        return 'ArrowRight';
    }
  };

  const getImprovementColor = (type: string) => {
    switch (type) {
      case 'nutrition':
        return '#10b981'; // emerald-500
      case 'ingredient':
        return '#22c55e'; // green-500
      case 'environmental':
        return '#06b6d4'; // cyan-500
      case 'cost':
        return '#f59e0b'; // amber-500
      default:
        return '#6b7280'; // gray-500
    }
  };

  if (!suggestedProduct) {
    return (
      <View className={`p-4 bg-gray-100 dark:bg-gray-800 rounded-lg ${className}`}>
        <ThemedText className="text-center text-gray-500">
          Product not found
        </ThemedText>
      </View>
    );
  }

  const improvementColor = getImprovementColor(swap.improvementType);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className={`bg-background border border-border rounded-xl p-4 ${className}`}
    >
      {/* Improvement Badge */}
      <View className="flex-row items-center mb-3">
        <View 
          className="w-6 h-6 rounded-full items-center justify-center mr-2"
          style={{ backgroundColor: improvementColor + '20' }}
        >
          <Icon 
            name={getImprovementIcon(swap.improvementType)} 
            size={12} 
            color={improvementColor}
          />
        </View>
        <ThemedText 
          className="text-sm font-medium flex-1"
          style={{ color: improvementColor }}
        >
          {swap.improvementType.charAt(0).toUpperCase() + swap.improvementType.slice(1)} Improvement
        </ThemedText>
        <ThemedText className="text-xs text-gray-500">
          {Math.round(swap.confidenceScore * 100)}% match
        </ThemedText>
      </View>

      {/* Product Info */}
      <View className="flex-row">
        {/* Product Image */}
        <Image
          source={
            suggestedProduct.imageUrl 
              ? { uri: suggestedProduct.imageUrl }
              : require('@/assets/img/service-1.jpg')
          }
          className="w-16 h-16 rounded-lg mr-3"
          resizeMode="cover"
        />
        
        {/* Product Details */}
        <View className="flex-1">
          <ThemedText className="text-base font-semibold mb-1">
            {suggestedProduct.name}
          </ThemedText>
          <ThemedText className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {suggestedProduct.brand}
          </ThemedText>
          
          {/* Health Score */}
          <ScoreChip score={suggestedProduct.healthScore} showLabel={false} />
        </View>
      </View>

      {/* Improvement Reason */}
      <View className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <ThemedText className="text-sm text-gray-700 dark:text-gray-300">
          {swap.reason}
        </ThemedText>
      </View>

      {/* Estimated Savings */}
      {swap.estimatedSavings && (
        <View className="mt-3 flex-row flex-wrap gap-2">
          {swap.estimatedSavings.calories && (
            <View className="flex-row items-center bg-blue-50 dark:bg-blue-900 px-2 py-1 rounded">
              <Icon name="Minus" size={12} className="mr-1" />
              <ThemedText className="text-xs text-blue-700 dark:text-blue-300">
                {Math.abs(swap.estimatedSavings.calories)} cal
              </ThemedText>
            </View>
          )}
          {swap.estimatedSavings.sugar && swap.estimatedSavings.sugar > 0 && (
            <View className="flex-row items-center bg-green-50 dark:bg-green-900 px-2 py-1 rounded">
              <Icon name="Minus" size={12} className="mr-1" />
              <ThemedText className="text-xs text-green-700 dark:text-green-300">
                {swap.estimatedSavings.sugar}g sugar
              </ThemedText>
            </View>
          )}
          {swap.estimatedSavings.sodium && swap.estimatedSavings.sodium > 0 && (
            <View className="flex-row items-center bg-purple-50 dark:bg-purple-900 px-2 py-1 rounded">
              <Icon name="Minus" size={12} className="mr-1" />
              <ThemedText className="text-xs text-purple-700 dark:text-purple-300">
                {swap.estimatedSavings.sodium}mg sodium
              </ThemedText>
            </View>
          )}
        </View>
      )}

      {/* Swap Action Button */}
      <TouchableOpacity
        onPress={onSwapPress}
        className="mt-4 bg-primary py-3 rounded-lg flex-row items-center justify-center"
        activeOpacity={0.8}
      >
        <Icon name="ArrowRight" size={16} className="mr-2" />
        <ThemedText className="text-invert font-medium">
          Try This Instead
        </ThemedText>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

interface SwapListProps {
  swaps: Swap[];
  products: Product[];
  onSwapPress?: (swap: Swap, product: Product) => void;
  onProductPress?: (product: Product) => void;
  className?: string;
}

export const SwapList: React.FC<SwapListProps> = ({ 
  swaps, 
  products, 
  onSwapPress,
  onProductPress,
  className = '' 
}) => {
  if (swaps.length === 0) {
    return (
      <View className={`p-6 items-center ${className}`}>
        <Icon name="CheckCircle" size={32} className="mb-2 opacity-50" />
        <ThemedText className="text-center text-gray-500">
          This product is already a great choice!{'\n'}No better alternatives found.
        </ThemedText>
      </View>
    );
  }

  return (
    <View className={`gap-4 ${className}`}>
      {swaps.map((swap, index) => {
        const suggestedProduct = products.find(p => p.id === swap.suggestedProductId);
        return (
          <SwapCard
            key={swap.id}
            swap={swap}
            suggestedProduct={suggestedProduct}
            onPress={() => suggestedProduct && onProductPress?.(suggestedProduct)}
            onSwapPress={() => suggestedProduct && onSwapPress?.(swap, suggestedProduct)}
          />
        );
      })}
    </View>
  );
};
