import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList } from 'react-native';

import Avatar from '../../../components/Avatar';
import Header from '../../../components/Header';
import Icon from '../../../components/Icon';
import Section from '../../../components/layout/Section';
import ScoreChip from '../../../components/score/ScoreChip';
import ThemedScroller from '../../../components/ThemeScroller';
import { getProductById, getScore, type Product, type ScoreSummary } from '../../../lib/api';

type CompareRow = {
  id: string;
  product: Product;
  score: ScoreSummary;
};

export default function CompareScreen() {
  const router = useRouter();
  const { id, ids } = useLocalSearchParams<{ id?: string; ids?: string }>();

  // resolve up to 3 product ids: ?ids=a,b,c or [id] + defaults
  const compareIds = useMemo(() => {
    const fromQuery = (ids || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (fromQuery.length >= 2 && fromQuery.length <= 3) return fromQuery.slice(0, 3);
    const base = String(id || '123');
    const defaults = ['yog-plain', 'yog-greek'].filter((x) => x !== base);
    return [base, ...defaults].slice(0, 3);
  }, [id, ids]);

  // fetch + sort by score desc
  const [rows, setRows] = useState<CompareRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      const entries: CompareRow[] = [];
      for (const pid of compareIds) {
        const product = (await getProductById(pid)).product;
        const score = await getScore(pid);
        entries.push({ id: pid, product, score });
      }
      if (!mounted) return;
      entries.sort((a, b) => b.score.final - a.score.final);
      setRows(entries);
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [compareIds]);

  const winner = rows[0];

  return (
    <>
      <Header
        title="Compare Products"
        className="bg-secondary"
        leftComponent={
          <Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />
        }
        rightComponents={[
          <TouchableOpacity key="close" onPress={() => router.back()}>
            <Icon name="X" size={24} className="text-light-text dark:text-dark-text" />
          </TouchableOpacity>,
        ]}
      />

      <View className="flex-1 bg-background">
        <FlatList
          data={loading ? [] : rows}
          keyExtractor={(r) => r.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListHeaderComponent={
            <>
              <Section title="Top choice" subtitle="Ranked by KidSmart score" className="px-global mt-8 mb-6">
                {/* Winner card */}
                {!loading && winner && (
                  <TouchableOpacity
                    className="bg-secondary rounded-2xl p-4 mb-4"
                    onPress={() => router.replace(`/product/${winner.id}`)}
                    accessibilityRole="button"
                    accessibilityLabel={`Open ${winner.product.name}`}
                  >
                    <View className="flex-row items-center">
                      <Image
                        source={{ uri: winner.product.image }}
                        style={{ width: 64, height: 64, borderRadius: 12 }}
                      />
                      <View className="flex-1 ml-12 mr-3">
                        <Text className="text-base font-semibold" numberOfLines={1}>
                          {winner.product.name}
                        </Text>
                        <Text className="text-sm opacity-70" numberOfLines={1}>
                          {winner.product.brand}
                        </Text>
                      </View>
                      <ScoreChip score={winner.score.final} label={winner.score.label} />
                    </View>

                    {/* ribbon */}
                    <View
                      style={{
                        position: 'absolute',
                        left: -6,
                        top: 12,
                        transform: [{ rotate: '-15deg' }],
                      }}
                    >
                      <Ribbon label="Winner" />
                    </View>
                  </TouchableOpacity>
                )}
              </Section>

              <Section title="All contenders" className="px-global mb-6" />
            </>
          }
          ListEmptyComponent={
            loading ? (
              <View className="flex-1 justify-center items-center py-8">
                <Text className="opacity-70">Loading…</Text>
              </View>
            ) : (
              <View className="flex-1 justify-center items-center py-8">
                <Text>No items.</Text>
              </View>
            )
          }
          renderItem={({ item, index }) => (
            <View className="px-global mb-3">
              <TouchableOpacity
                className="bg-secondary rounded-xl p-4"
                onPress={() => router.push(`/product/${item.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`Open ${item.product.name}`}
              >
                <View className="flex-row items-center">
                  <Text className="w-6 text-lg font-bold text-emerald-600">{index + 1}</Text>
                  <Image
                    source={{ uri: item.product.image }}
                    style={{ width: 48, height: 48, borderRadius: 10 }}
                  />
                  <View className="flex-1 ml-3">
                    <Text className="text-base font-semibold" numberOfLines={1}>
                      {item.product.name}
                    </Text>
                    <Text className="text-sm opacity-70" numberOfLines={1}>
                      {item.product.brand}
                    </Text>
                  </View>
                  <ScoreChip score={item.score.final} label={item.score.label} size="sm" />
                </View>
              </TouchableOpacity>
            </View>
          )}
          ListFooterComponent={
            winner ? (
              <View className="px-global py-6">
                <TouchableOpacity
                  className="rounded-xl px-4 py-3"
                  onPress={() => router.replace(`/product/${winner.id}`)}
                  accessibilityRole="button"
                  accessibilityLabel={`Use best alternative: ${winner.product.name}`}
                  accessibilityHint="Navigate to the top scoring product"
                  style={{ 
                    minHeight: 44,
                    backgroundColor: '#10b981', // emerald-500 for consistency with ribbon
                  }}
                >
                  <Text 
                    className="text-center text-base font-semibold"
                    style={{ color: 'white' }}
                  >
                    Use best alternative ({winner.product.name})
                  </Text>
                </TouchableOpacity>
              </View>
            ) : null
          }
        />
      </View>
    </>
  );
}

/** --- small presentational helpers --- */

function Ribbon({ label }: { label: string }) {
  return (
    <View className="bg-emerald-500 px-3 py-1 rounded-full shadow">
      <Text className="text-white text-xs font-bold uppercase">{label}</Text>
    </View>
  );
}