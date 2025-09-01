// components/score/ScoreChip.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { useThemeColors } from '../../app/contexts/ThemeColors';
import ThemedText from '../ThemedText';

// Using simple string concatenation instead of classnames for now
function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

type Props = {
  score: number;
  label?: 'Great' | 'Good' | 'Limit' | 'Avoid';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

function band(score: number) {
  const scoreColors = {
    great: { bg: '#10B981', text: '#FFFFFF' }, // emerald-500, white
    good: { bg: '#0EA5E9', text: '#FFFFFF' }, // sky-500, white  
    limit: { bg: '#F59E0B', text: '#000000' }, // amber-500, black
    avoid: { bg: '#EF4444', text: '#FFFFFF' }, // rose-500, white
  };

  if (score >= 80) return { label: 'Great' as const, colors: scoreColors.great };
  if (score >= 60) return { label: 'Good' as const, colors: scoreColors.good };
  if (score >= 40) return { label: 'Limit' as const, colors: scoreColors.limit };
  return { label: 'Avoid' as const, colors: scoreColors.avoid };
}

const sizeMap = {
  sm: 'px-2 py-1 rounded-md',
  md: 'px-3 py-1.5 rounded-lg',
  lg: 'px-4 py-2 rounded-xl',
};

export default function ScoreChip({ score, label, size = 'md', className }: Props) {
  const colors = useThemeColors();
  const b = band(score);
  const resolvedLabel = label ?? b.label;
  
  return (
    <View className={cn('flex-row items-center', className)}>
      <View 
        className={sizeMap[size]}
        style={{ backgroundColor: b.colors.bg }}
      >
        <Text 
          className="font-semibold"
          style={{ color: b.colors.text }}
        >
          {score}
          <Text style={{ color: b.colors.text, opacity: 0.8 }}> /100</Text>
        </Text>
      </View>
      <ThemedText className="ml-2 text-base font-semibold">{resolvedLabel}</ThemedText>
    </View>
  );
}