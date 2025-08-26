import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Text className="text-base text-gray-600 mt-4">
        If you see this styled text centered on a white background, Nativewind is working correctly!
      </Text>
    </View>
  );
}
