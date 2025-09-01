// components/score/ScoreChip.tsx
import React from 'react';
import { View, Text } from 'react-native';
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
  if (score >= 80) return { label: 'Great' as const, color: 'bg-emerald-500', text: 'text-white' };
  if (score >= 60) return { label: 'Good' as const, color: 'bg-sky-500', text: 'text-white' };
  if (score >= 40) return { label: 'Limit' as const, color: 'bg-amber-500', text: 'text-black' };
  return { label: 'Avoid' as const, color: 'bg-rose-500', text: 'text-white' };
}

const sizeMap = {
  sm: 'px-2 py-1 rounded-md',
  md: 'px-3 py-1.5 rounded-lg',
  lg: 'px-4 py-2 rounded-xl',
};

export default function ScoreChip({ score, label, size = 'md', className }: Props) {
  const b = band(score);
  const resolvedLabel = label ?? b.label;
  return (
    <View className={cn('flex-row items-center', className)}>
      <View className={cn(b.color, sizeMap[size])}>
        <Text className={cn('font-semibold', b.text)}>
          {score}
          <Text className={cn('opacity-80')}> /100</Text>
        </Text>
      </View>
      <Text className="ml-2 text-base font-semibold">{resolvedLabel}</Text>
    </View>
  );
}