import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import ThemedText from '@/components/ThemedText';
import Icon from '@/components/Icon';

export interface Additive {
  name: string;
  riskLevel: 'low' | 'medium' | 'high';
  adiPercentage?: number; // Acceptable Daily Intake percentage
  description?: string;
}

interface RiskRowProps {
  additive: Additive;
  onPress?: () => void;
  className?: string;
}

export const RiskRow: React.FC<RiskRowProps> = ({ 
  additive, 
  onPress, 
  className = '' 
}) => {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high':
        return '#ef4444'; // red-500
      case 'medium':
        return '#f59e0b'; // amber-500
      case 'low':
        return '#10b981'; // emerald-500
      default:
        return '#6b7280'; // gray-500
    }
  };

  const getRiskLabel = (level: string) => {
    switch (level) {
      case 'high':
        return 'High Risk';
      case 'medium':
        return 'Medium Risk';
      case 'low':
        return 'Low Risk';
      default:
        return 'Unknown';
    }
  };

  const riskColor = getRiskColor(additive.riskLevel);

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      className={`flex-row items-center p-4 bg-background border border-border rounded-lg ${className}`}
      activeOpacity={onPress ? 0.7 : 1}
    >
      {/* Risk Indicator Dot */}
      <View 
        className="w-3 h-3 rounded-full mr-3"
        style={{ backgroundColor: riskColor }}
      />
      
      {/* Additive Info */}
      <View className="flex-1">
        <View className="flex-row items-center justify-between mb-1">
          <ThemedText className="text-base font-semibold">
            {additive.name}
          </ThemedText>
          <ThemedText 
            className="text-sm font-medium"
            style={{ color: riskColor }}
          >
            {getRiskLabel(additive.riskLevel)}
          </ThemedText>
        </View>
        
        {additive.adiPercentage && (
          <View className="flex-row items-center mb-1">
            <ThemedText className="text-sm text-gray-600 dark:text-gray-400">
              ADI: {additive.adiPercentage}% of daily limit
            </ThemedText>
          </View>
        )}
        
        {additive.description && (
          <ThemedText className="text-sm text-gray-500 dark:text-gray-400">
            {additive.description}
          </ThemedText>
        )}
      </View>
      
      {/* Chevron Icon */}
      {onPress && (
        <Icon 
          name="ChevronRight" 
          size={16} 
          className="ml-2 opacity-50"
        />
      )}
    </TouchableOpacity>
  );
};

interface AdditiveListProps {
  additives: Additive[];
  onAdditivePress?: (additive: Additive) => void;
  className?: string;
}

export const AdditiveList: React.FC<AdditiveListProps> = ({ 
  additives, 
  onAdditivePress, 
  className = '' 
}) => {
  if (additives.length === 0) {
    return (
      <View className={`p-6 items-center ${className}`}>
        <Icon name="CheckCircle" size={32} className="mb-2 opacity-50" />
        <ThemedText className="text-center text-gray-500">
          No concerning additives detected
        </ThemedText>
      </View>
    );
  }

  return (
    <View className={`gap-3 ${className}`}>
      {additives.map((additive, index) => (
        <RiskRow
          key={index}
          additive={additive}
          onPress={() => onAdditivePress?.(additive)}
        />
      ))}
    </View>
  );
};

// Helper function to generate mock additives
export const generateMockAdditives = (healthScore: number): Additive[] => {
  const baseAdditives: Additive[] = [
    {
      name: 'High Fructose Corn Syrup',
      riskLevel: 'high',
      adiPercentage: 85,
      description: 'Linked to obesity and metabolic issues'
    },
    {
      name: 'Sodium Benzoate',
      riskLevel: 'medium',
      adiPercentage: 45,
      description: 'Preservative that may form benzene'
    },
    {
      name: 'Natural Flavors',
      riskLevel: 'low',
      description: 'Generally recognized as safe'
    },
    {
      name: 'Red Dye #40',
      riskLevel: 'medium',
      adiPercentage: 30,
      description: 'Artificial coloring, may cause hyperactivity'
    },
    {
      name: 'Potassium Sorbate',
      riskLevel: 'low',
      adiPercentage: 15,
      description: 'Safe preservative in normal amounts'
    }
  ];

  // Return fewer additives for higher health scores
  if (healthScore >= 80) {
    return []; // No concerning additives
  } else if (healthScore >= 60) {
    return baseAdditives.filter(a => a.riskLevel === 'low').slice(0, 1);
  } else if (healthScore >= 40) {
    return baseAdditives.filter(a => a.riskLevel !== 'high').slice(0, 2);
  } else {
    return baseAdditives.slice(0, 3); // Include high-risk additives
  }
};
