import React from 'react';
import { View, Text } from 'react-native';
import useThemeColors from '@/app/contexts/ThemeColors';

interface ScoreChipProps {
  score: number;
  className?: string;
  showLabel?: boolean;
}

export const ScoreChip: React.FC<ScoreChipProps> = ({ 
  score, 
  className = '', 
  showLabel = true 
}) => {
  const colors = useThemeColors();

  const getScoreInfo = (score: number) => {
    if (score >= 80) {
      return {
        label: 'Great',
        color: '#10b981', // emerald-500
        bgColor: '#d1fae5', // emerald-100
        textColor: '#065f46' // emerald-800
      };
    } else if (score >= 60) {
      return {
        label: 'Good',
        color: '#f59e0b', // amber-500
        bgColor: '#fef3c7', // amber-100
        textColor: '#92400e' // amber-700
      };
    } else if (score >= 40) {
      return {
        label: 'Limit',
        color: '#f97316', // orange-500
        bgColor: '#fed7aa', // orange-100
        textColor: '#9a3412' // orange-700
      };
    } else {
      return {
        label: 'Avoid',
        color: '#ef4444', // red-500
        bgColor: '#fee2e2', // red-100
        textColor: '#991b1b' // red-800
      };
    }
  };

  const scoreInfo = getScoreInfo(score);

  return (
    <View 
      className={`flex-row items-center px-3 py-2 rounded-full ${className}`}
      style={{ backgroundColor: scoreInfo.bgColor }}
    >
      <View 
        className="w-2 h-2 rounded-full mr-2"
        style={{ backgroundColor: scoreInfo.color }}
      />
      <Text 
        className="text-sm font-semibold"
        style={{ color: scoreInfo.textColor }}
      >
        {score}
      </Text>
      {showLabel && (
        <Text 
          className="text-sm font-medium ml-1"
          style={{ color: scoreInfo.textColor }}
        >
          {scoreInfo.label}
        </Text>
      )}
    </View>
  );
};
