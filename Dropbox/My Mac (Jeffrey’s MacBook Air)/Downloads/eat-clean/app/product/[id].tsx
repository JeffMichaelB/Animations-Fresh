// app/product/[id].tsx
import React, { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, View, Text, TouchableOpacity } from 'react-native';

// Reuse existing primitives from your template:
import Card from '../../components/Card';
import Section from '../../components/layout/Section';
import ProgressBar from '../../components/ProgressBar';
import ThemeTabs, { ThemeTab } from '../../components/ThemeTabs';
import ThemeFlatList from '../../components/ThemeFlatList';
import { shadowPresets } from '../../utils/useShadow';

import ScoreChip from '../../components/score/ScoreChip';

// Mock data helpers
import {
  getProductById,
  getScore,
  getSwaps,
  type Product,
  type ScoreSummary,
  type Swap,
} from '../../lib/mocks';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [score, setScore] = useState<ScoreSummary | null>(null);
  const [swaps, setSwaps] = useState<Swap[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const pid = String(id || '123');
      const p = (await getProductById(pid)).product;
      const s = await getScore(pid);
      const sw = await getSwaps(pid);
      if (!mounted) return;
      setProduct(p);
      setScore(s);
      setSwaps(sw);
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!product || !score) {
    return (
      <ScrollView className="flex-1 bg-background">
        <View className="px-global pt-global">
          <Text className="text-2xl font-bold">Loading…</Text>
        </View>
      </ScrollView>
    );
  }

  const tabs = ['Nutrition', 'Additives', 'Organic/Safety', 'Swaps'];

  return (
    <ScrollView className="flex-1 bg-background">
      {/* Header */}
      <View className="px-global pt-global">
        <Text className="text-2xl font-bold">{product.name}</Text>
        <Text className="text-base opacity-70">
          {product.brand} • {product.category}
        </Text>

        <View className="mt-4 flex-row items-center">
          <ScoreChip score={score.final} label={score.label} />
        </View>

        <View className="mt-3 flex-row flex-wrap">
          {score.badges.map((b) => (
            <View key={b} className="mr-2 mb-2 rounded-full bg-secondary px-3 py-1">
              <Text className="text-sm">{b}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Image */}
      <View className="mx-global mt-4 rounded-xl overflow-hidden bg-secondary" style={shadowPresets.medium}>
        <Image
          source={{ uri: product.image }}
          resizeMode="cover"
          style={{ width: '100%', height: 260 }}
        />
      </View>

      {/* Why it matters */}
      <Section title="Why it matters for kids 4–8" className="px-global mt-4">
        <Text className="text-base leading-6">
          Balanced choice: protein and calcium support bones; moderate sugar to watch. Consider plain yogurt with fruit
          for even less sugar.
        </Text>
      </Section>

      {/* Tabs */}
      <View className="mt-4 px-global">
        <ThemeTabs>
          <ThemeTab name="Nutrition">
            <NutritionPanel product={product} breakdown={score.breakdown} />
          </ThemeTab>
          <ThemeTab name="Additives">
            <AdditivesPanel product={product} breakdown={score.breakdown} />
          </ThemeTab>
          <ThemeTab name="Organic/Safety">
            <OrganicPanel product={product} breakdown={score.breakdown} />
          </ThemeTab>
          <ThemeTab name="Swaps">
            <SwapsPanel swaps={swaps} onOpen={(pid) => router.push(`/product/${pid}`)} />
          </ThemeTab>
        </ThemeTabs>
      </View>

      {/* Compare CTA */}
      <View className="px-global py-6">
        <TouchableOpacity
          className="rounded-xl bg-primary px-4 py-3"
          onPress={() => router.push(`/product/${product.id}/compare`)}
        >
          <Text className="text-center text-base font-semibold text-white">Compare</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ---------- Panels (local, simple & self-contained) ----------

function NutritionPanel({ product, breakdown }: { product: Product; breakdown: ScoreSummary['breakdown'] }) {
  const n = product.nutrition.perServing;
  const micros = product.nutrition.micros ?? {};

  const rows: Array<{ label: string; value: string; pct?: number }> = [
    { label: 'Calories', value: `${n.energyKcal} kcal` },
    { label: 'Added Sugar', value: `${n.sugar_g} g`, pct: pctOf(n.sugar_g, 10) }, // arbitrary goal for mock
    { label: 'Sodium', value: `${n.sodium_mg} mg`, pct: pctOf(n.sodium_mg, 350) },
    { label: 'Saturated Fat', value: `${n.sat_fat_g} g`, pct: pctOf(n.sat_fat_g, 13) },
    { label: 'Protein', value: `${n.protein_g} g`, pct: pctOf(n.protein_g, 20) },
    { label: 'Fiber', value: `${n.fiber_g} g`, pct: pctOf(n.fiber_g, 14) },
  ];

  return (
    <View className="mt-3">
      {rows.map((r) => (
        <View key={r.label} className="mb-3 p-4 rounded-xl bg-secondary">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-semibold">{r.label}</Text>
            <Text className="text-base opacity-70">{r.value}</Text>
          </View>
          {typeof r.pct === 'number' && (
            <View className="mt-2">
              <ProgressBar percentage={Math.max(0, Math.min(100, r.pct))} />
            </View>
          )}
        </View>
      ))}

      {/* Micronutrients */}
      <Section title="Micronutrients" className="mt-2">
        <View className="mt-2">
          {(['calcium_dv', 'vitD_dv', 'iron_dv', 'zinc_dv'] as const).map((k) => {
            const labelMap: Record<typeof k, string> = {
              calcium_dv: 'Calcium',
              vitD_dv: 'Vitamin D',
              iron_dv: 'Iron',
              zinc_dv: 'Zinc',
            };
            const v = (micros as any)[k];
            if (!v && v !== 0) return null;
            return (
              <View key={k} className="mb-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-base">{labelMap[k]}</Text>
                  <Text className="text-base font-medium">{v}% DV</Text>
                </View>
                <View className="mt-1">
                  <ProgressBar percentage={Math.max(0, Math.min(100, Number(v)))} />
                </View>
              </View>
            );
          })}
        </View>
      </Section>

      {/* Score breakdown snippet */}
      <Section title="Score factors" className="mt-2">
        <View className="mt-2">
          <BreakdownRow label="Nutrition subtotal" value={`${breakdown.nutritional.subtotal}/55`} />
          <BreakdownRow label="Growth shield" value={`+${breakdown.nutritional.growth_shield}`} />
          <BreakdownRow label="Micronutrient bonus" value={`+${breakdown.nutritional.micros_bonus}`} />
        </View>
      </Section>
    </View>
  );
}

function AdditivesPanel({ product, breakdown }: { product: Product; breakdown: ScoreSummary['breakdown'] }) {
  const items = breakdown.additives_processing.items;
  return (
    <View className="mt-3">
      {items.length === 0 ? (
        <View className="p-4 rounded-xl bg-secondary">
          <Text className="text-base">No flagged additives.</Text>
        </View>
      ) : (
        items.map((it) => (
          <View key={it.code} className="mb-3 p-4 rounded-xl bg-secondary">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <RiskDot risk={it.risk} />
                <Text className="ml-2 text-base font-semibold">{displayAdditive(product, it.code)}</Text>
              </View>
              <Text className="text-base opacity-70">-{it.penalty} pts</Text>
            </View>
            {typeof it.percentADI === 'number' && (
              <Text className="mt-1 text-sm opacity-70">
                ~{Math.round((it.percentADI || 0) * 100)}% ADI per serving
              </Text>
            )}
          </View>
        ))
      )}
      <Section title="Processing">
        <BreakdownRow label="NOVA penalty" value={`-${breakdown.additives_processing.nova} pts`} />
      </Section>
    </View>
  );
}

function OrganicPanel({ product, breakdown }: { product: Product; breakdown: ScoreSummary['breakdown'] }) {
  return (
    <View className="mt-3">
      <View className="mb-3 p-4 rounded-xl bg-secondary">
        <Text className="text-base">
          {product.isOrganic ? 'Certified organic' : 'Conventional'} • Packaging:{' '}
          {(product.packaging ?? ['N/A']).join(', ')}
        </Text>
      </View>
      <BreakdownRow label="Organic & safety bonus" value={`+${breakdown.organic_safety} pts`} />
      <BreakdownRow
        label="Personalization"
        value={`${breakdown.personalization >= 0 ? '+' : ''}${breakdown.personalization} pts`}
      />
      <BreakdownRow label="Category bonus" value={`+${breakdown.category_bonus} pts`} />
    </View>
  );
}

function SwapsPanel({ swaps, onOpen }: { swaps: Swap[]; onOpen: (id: string) => void }) {
  if (!swaps || swaps.length === 0) {
    return (
      <View className="mt-3 p-4 rounded-xl bg-secondary">
        <Text className="text-base">No alternatives available yet.</Text>
      </View>
    );
  }
  return (
    <View className="mt-3">
      <ThemeFlatList
        data={swaps}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => onOpen(item.id)} className="mb-3">
            <View className="p-4 rounded-xl bg-secondary">
              <View className="flex-row items-center">
                <Image source={{ uri: item.image }} style={{ width: 64, height: 64, borderRadius: 8 }} />
                <View className="ml-3 flex-1">
                  <Text className="text-base font-semibold">{item.name}</Text>
                  <Text className="text-sm opacity-70">{item.brand}</Text>
                </View>
                <ScoreChip score={item.score} />
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// ---------- Tiny local helpers ----------

function pctOf(value: number, goal: number) {
  if (!goal) return 0;
  return (value / goal) * 100;
}

function BreakdownRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="mb-2 flex-row items-center justify-between">
      <Text className="text-base">{label}</Text>
      <Text className="text-base font-semibold">{value}</Text>
    </View>
  );
}

function RiskDot({ risk }: { risk: 'low' | 'moderate' | 'high' }) {
  const color = risk === 'high' ? 'bg-rose-500' : risk === 'moderate' ? 'bg-amber-500' : 'bg-emerald-500';
  return <View className={`h-3 w-3 rounded-full ${color}`} />;
}

function displayAdditive(product: Product, code: string) {
  const found = product.additives.find((a) => a.code === code);
  return found?.name ?? code;
}