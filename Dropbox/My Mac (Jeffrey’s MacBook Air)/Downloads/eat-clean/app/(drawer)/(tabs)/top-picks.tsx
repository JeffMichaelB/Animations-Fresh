// app/(drawer)/(tabs)/top-picks.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import Section from '../../../components/layout/Section';
import ThemeFlatList from '../../../components/ThemeFlatList';
import ScoreChip from '../../../components/score/ScoreChip';

// ⬇️ import the right type & api
import { getTopByCategory } from '../../../lib/api';
import type { Swap } from '../../../lib/api';

const CATEGORIES: Array<'Yogurt' | 'Cereal' | 'Snacks' | 'Drinks'> = [
  'Yogurt',
  'Cereal',
  'Snacks',
  'Drinks',
];

export default function TopPicksScreen() {
  const router = useRouter();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Yogurt');
  const [items, setItems] = useState<Swap[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const list = await getTopByCategory(category);
        if (mounted) setItems(list);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [category]);

  return (
    <View className="flex-1 bg-background px-global pt-global">
      <Text className="text-2xl font-bold">Top Picks</Text>
      <Text className="opacity-70">Best-scoring items by category</Text>

      {/* simple category selector (replace with your real chips/tabs if you have them) */}
      <View className="mt-4 flex-row flex-wrap">
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setCategory(cat)}
            className={`mr-2 mb-2 rounded-full px-3 py-1 ${cat === category ? 'bg-primary' : 'bg-secondary'}`}
          >
            <Text className={`${cat === category ? 'text-white' : 'text-text'}`}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Section title={category} className="mt-4">
        {loading ? (
          <View className="p-4 bg-secondary rounded-lg">
            <Text>Loading…</Text>
          </View>
        ) : (
          <ThemeFlatList
            data={items}
            keyExtractor={(it) => it.id}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => router.push(`/product/${item.id}`)} className="mb-3">
                <View className="flex-row items-center p-4 bg-secondary rounded-lg">
                  <Image source={{ uri: item.image }} style={{ width: 64, height: 64, borderRadius: 8 }} />
                  <View className="ml-3 flex-1">
                    <Text className="text-base font-semibold">{item.name}</Text>
                    <Text className="text-sm opacity-70">{item.brand}</Text>
                  </View>
                  <ScoreChip score={item.score} />
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </Section>
    </View>
  );
}