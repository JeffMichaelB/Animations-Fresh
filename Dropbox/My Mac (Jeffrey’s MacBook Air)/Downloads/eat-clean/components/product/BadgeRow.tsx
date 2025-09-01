import React from 'react';
import { View } from 'react-native';
import Icon from '@/components/Icon';
import ThemedText from '@/components/ThemedText';
import useThemeColors from '@/app/contexts/ThemeColors';

interface HealthBenefit {
  icon: 'Bone' | 'Brain' | 'Bug' | 'Leaf' | 'Zap';
  label: string;
  value: number; // 0-100 percentage
  color: string;
}

interface BadgeRowProps {
  benefits: HealthBenefit[];
  className?: string;
}

export const BadgeRow: React.FC<BadgeRowProps> = ({ benefits, className = '' }) => {
  const colors = useThemeColors();

  const renderBadge = (benefit: HealthBenefit, index: number) => (
    <View key={index} className="items-center flex-1">
      <View 
        className="w-12 h-12 rounded-full items-center justify-center mb-2"
        style={{ backgroundColor: benefit.color + '20' }} // 20% opacity
      >
        <Icon 
          name={benefit.icon} 
          size={20} 
          color={benefit.color}
        />
      </View>
      <ThemedText className="text-xs font-medium text-center mb-1">
        {benefit.label}
      </ThemedText>
      <View className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
        <View 
          className="h-1.5 rounded-full"
          style={{ 
            width: `${benefit.value}%`,
            backgroundColor: benefit.color 
          }}
        />
      </View>
      <ThemedText className="text-xs text-gray-500 mt-1">
        {benefit.value}%
      </ThemedText>
    </View>
  );

  return (
    <View className={`flex-row gap-3 ${className}`}>
      {benefits.map(renderBadge)}
    </View>
  );
};

// Helper function to generate mock health benefits
export const generateHealthBenefits = (
  protein: number,
  fiber: number,
  isOrganic: boolean,
  healthScore: number
): HealthBenefit[] => {
  return [
    {
      icon: 'Bone',
      label: 'Bone Health',
      value: Math.min(Math.round((protein / 20) * 100), 100),
      color: '#8b5cf6' // purple-500
    },
    {
      icon: 'Brain',
      label: 'Brain Function',
      value: Math.min(Math.round((fiber / 10) * 100), 100),
      color: '#06b6d4' // cyan-500
    },
    {
      icon: 'Bug',
      label: 'Gut Health',
      value: Math.min(Math.round((fiber / 8) * 100), 100),
      color: '#10b981' // emerald-500
    },
    {
      icon: 'Leaf',
      label: 'Natural',
      value: isOrganic ? 100 : Math.round(healthScore * 0.8),
      color: '#22c55e' // green-500
    },
    {
      icon: 'Zap',
      label: 'Energy',
      value: Math.round(healthScore * 0.9),
      color: '#f59e0b' // amber-500
    }
  ];
};
