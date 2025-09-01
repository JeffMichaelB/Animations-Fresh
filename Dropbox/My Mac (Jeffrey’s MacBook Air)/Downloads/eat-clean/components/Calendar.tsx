import React, { useState } from 'react';
import { View, StyleProp, ViewStyle, TouchableOpacity } from 'react-native';
import useThemeColors from '@/app/contexts/ThemeColors';
import ThemedText from './ThemedText';
import Icon from './Icon';

interface ThemedCalendarProps {
  onDateChange: (date: Date) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
  initialDate?: Date;
  maxDate?: string;
  minDate?: string;
}

export const ThemedCalendar: React.FC<ThemedCalendarProps> = ({
  onDateChange,
  className = '',
  style,
  initialDate = new Date('1990-01-01'),
  maxDate = new Date().toISOString().split('T')[0],
  minDate = '1900-01-01',
}) => {
  const colors = useThemeColors();
  const [selectedDate, setSelectedDate] = useState(
    initialDate.toISOString().split('T')[0]
  );

  const handleDatePress = () => {
    // Simple date selection placeholder
    const today = new Date();
    setSelectedDate(today.toISOString().split('T')[0]);
    onDateChange(today);
  };

  return (
    <View className={`rounded-2xl overflow-hidden ${className}`} style={style}>
      <View 
        style={{ backgroundColor: colors.secondary, borderColor: colors.border, borderWidth: 1 }}
        className="p-6 items-center"
      >
        <ThemedText className="text-lg font-semibold mb-4">
          Calendar Placeholder
        </ThemedText>
        <ThemedText className="text-sm text-center mb-4 opacity-70">
          Selected: {new Date(selectedDate).toLocaleDateString()}
        </ThemedText>
        <TouchableOpacity
          onPress={handleDatePress}
          className="px-4 py-2 rounded-lg"
          style={{ backgroundColor: colors.highlight }}
        >
          <ThemedText style={{ color: colors.invert }}>
            Select Today
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ThemedCalendar; 