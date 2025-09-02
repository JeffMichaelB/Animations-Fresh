import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity } from 'react-native';

import useThemeColors from '../../../app/contexts/ThemeColors';
import Card from '../../../components/Card';
import ThemeFlatList from '../../../components/ThemeFlatList';
import Section from '../../../components/layout/Section';
import ScoreChip from '../../../components/score/ScoreChip';
import { getProductById, getScore, type Product, type ScoreSummary } from '../../../lib/api'; // <- uses your data-source adapter (mocks/live)

type CompareRow = {
  id: string;
  product: Product;
  score: ScoreSummary;
};

export default function CompareScreen() {
  const router = useRouter();
  const { id, ids } = useLocalSearchParams<{ id?: string; ids?: string }>();
  const colors = useThemeColors();

  // 1) Resolve list of product IDs to compare
  const compareIds = useMemo(() => {
    // allow /product/[id]/compare?ids=a,b,c OR default to (route id + 2 defaults)
    const fromQuery = (ids || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (fromQuery.length >= 2 && fromQuery.length <= 3) return fromQuery.slice(0, 3);
    // fallback defaults
    const base = String(id || '123');
    const defaults = ['yog-plain', 'yog-greek'].filter((x) => x !== base);
    return [base, ...defaults].slice(0, 3);
  }, [id, ids]);

  // 2) Load products + scores (mock adapter resolves instantly)
  const [rows, setRows] = useState<CompareRow[]>([]);
  useEffect(() => {
    let mounted = true;
    (async () => {
      const entries: CompareRow[] = [];
      for (const pid of compareIds) {
        const product = (await getProductById(pid)).product;
        const score = await getScore(pid);
        entries.push({ id: pid, product, score });
      }
      if (!mounted) return;
      // sort DESC by score to highlight "best"
      entries.sort((a, b) => b.score.final - a.score.final);
      setRows(entries);
    })();
    return () => {
      mounted = false;
    };
  }, [compareIds]);

  const best = rows[0];

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="px-global pt-global">
        <Text className="text-2xl font-bold">Compare Products</Text>
        <Text className="opacity-70 mt-1">
          Pick the best option based on score and key nutrients.
        </Text>
      </View>

      {/* Top strip: small thumbnails + scores */}
      <Section title="Side-by-side" className="px-global mt-4">
        <View className="flex-row gap-3">
          {rows.map((row) => (
            <CardContainer key={row.id} className="flex-1">
              <View className="items-center">
                <Image
                  source={{ uri: row.product.image }}
                  style={{ width: 72, height: 72, borderRadius: 8 }}
                  accessibilityLabel={`${row.product.name} product image`}
                />
                <Text className="mt-2 text-center font-semibold" numberOfLines={2}>
                  {row.product.name}
                </Text>
                <Text className="text-sm opacity-70" numberOfLines={1}>
                  {row.product.brand}
                </Text>
                <View className="mt-2">
                  <ScoreChip score={row.score.final} label={row.score.label} size="sm" />
                </View>
              </View>
            </CardContainer>
          ))}
        </View>
      </Section>

      {/* Key nutrient table */}
      <Section title="Per-serving comparison" className="px-global mt-4">
        <CardContainer>
          <HeaderRow labels={rows.map((r) => short(r.product.name))} />
          <DataRow
            label="Calories (kcal)"
            values={rows.map((r) => r.product.nutrition.perServing.energyKcal.toString())}
          />
          <DataRow
            label="Added sugar (g)"
            values={rows.map((r) => r.product.nutrition.perServing.sugar_g.toString())}
          />
          <DataRow
            label="Sodium (mg)"
            values={rows.map((r) => r.product.nutrition.perServing.sodium_mg.toString())}
          />
          <DataRow
            label="Protein (g)"
            values={rows.map((r) => r.product.nutrition.perServing.protein_g.toString())}
          />
          <DataRow
            label="Saturated fat (g)"
            values={rows.map((r) => r.product.nutrition.perServing.sat_fat_g.toString())}
          />
          <DataRow
            label="Fiber (g)"
            values={rows.map((r) => r.product.nutrition.perServing.fiber_g.toString())}
          />
        </CardContainer>
      </Section>

      {/* Additives flags */}
      <Section title="Additives flags" className="px-global mt-4">
        <CardContainer>
          <HeaderRow labels={rows.map((r) => short(r.product.name))} />
          <DataRow
            label="Flagged additives (count)"
            values={rows.map((r) => r.score.breakdown.additives_processing.items.length.toString())}
          />
          <DataRow
            label="NOVA penalty (pts)"
            values={rows.map((r) => r.score.breakdown.additives_processing.nova.toString())}
          />
        </CardContainer>
      </Section>

      {/* Swipable list for details (optional nicety) */}
      <Section title="Details" className="px-global mt-4">
        <ThemeFlatList
          data={rows}
          keyExtractor={(r) => r.id}
          horizontal
          renderItem={({ item }) => (
            <CardContainer className="mr-3" style={{ width: 260 }}>
              <Text className="text-base font-semibold">{item.product.name}</Text>
              <Text className="text-sm opacity-70">
                {item.product.brand} • {item.product.category}
              </Text>
              <View className="mt-2">
                <Text className="text-sm">Micronutrients:</Text>
                {renderMicros(item.product)}
              </View>
            </CardContainer>
          )}
        />
      </Section>

      {/* CTA: use best alternative */}
      {best && (
        <View className="px-global py-6">
          <TouchableOpacity
            className="rounded-xl bg-primary px-4 py-3"
            onPress={() => router.replace(`/product/${best.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`Use best alternative: ${best.product.name}`}
            accessibilityHint="Navigate to the highest-scoring product details"
            style={{ minHeight: 44, minWidth: 44 }}
          >
            <Text className="text-center text-base font-semibold text-white">
              Use best alternative ({best.product.name})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

// ---------- small presentational helpers ----------

function short(name: string, max = 12) {
  return name.length > max ? name.slice(0, max - 1) + '…' : name;
}

function HeaderRow({ labels }: { labels: string[] }) {
  return (
    <View className="flex-row items-center py-2 border-b border-border">
      <Cell label="" isHeader />
      {labels.map((l, i) => (
        <Cell key={i} label={l} isHeader />
      ))}
    </View>
  );
}

function DataRow({ label, values }: { label: string; values: string[] }) {
  return (
    <View className="flex-row items-center py-3 border-b border-border">
      <Cell label={label} />
      {values.map((v, i) => (
        <Cell key={i} label={v} align="center" />
      ))}
    </View>
  );
}

function Cell({
  label,
  isHeader = false,
  align = 'left',
}: {
  label: string;
  isHeader?: boolean;
  align?: 'left' | 'center' | 'right';
}) {
  return (
    <View
      className={`flex-1 ${align === 'center' ? 'items-center' : align === 'right' ? 'items-end' : ''}`}
    >
      <Text
        className={`${isHeader ? 'font-semibold' : ''} ${isHeader ? 'text-sm' : 'text-base'}`}
        numberOfLines={2}
        accessibilityRole={isHeader ? 'header' : 'text'}
        accessibilityLabel={isHeader ? `${label} column header` : label}
      >
        {label}
      </Text>
    </View>
  );
}

function renderMicros(p: Product) {
  const m = p.nutrition.micros || {};
  const entries = [
    ['Calcium', (m as any).calcium_dv],
    ['Vitamin D', (m as any).vitD_dv],
    ['Iron', (m as any).iron_dv],
    ['Zinc', (m as any).zinc_dv],
  ].filter(([, v]) => typeof v === 'number');
  if (!entries.length) return <Text className="text-sm opacity-60">No micronutrient data.</Text>;
  return (
    <View className="mt-1">
      {entries.map(([k, v]) => (
        <View key={String(k)} className="flex-row items-center justify-between py-1">
          <Text className="text-sm">{k}</Text>
          <Text className="text-sm font-medium">{v}% DV</Text>
        </View>
      ))}
    </View>
  );
}

// Simple card container for the compare screen
function CardContainer({
  children,
  className = '',
  style = {},
}: {
  children: React.ReactNode;
  className?: string;
  style?: any;
}) {
  return (
    <View className={`bg-secondary rounded-lg p-4 ${className}`} style={style}>
      {children}
    </View>
  );
}
