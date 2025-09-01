import Header from 'components/Header';
import Icon from 'components/Icon';
import ThemedScroller from 'components/ThemeScroller';
import ThemedText from 'components/ThemedText';
import React, { useState, useEffect } from 'react';
import { View } from 'react-native';

import Avatar from '@/components/Avatar';
import BarChartCard from '@/components/BarChartCard';
import { SmallChartCard } from '@/components/SmallChartCard';
import { SmallCircleCard } from '@/components/SmallCircleCard';
import Section from '@/components/layout/Section';
import { getWeeklyInsights, WeeklyInsights } from '@/lib/api';

export default function InsightsScreen() {
  const [insights, setInsights] = useState<WeeklyInsights | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      setLoading(true);
      const data = await getWeeklyInsights();
      setInsights(data);
    } catch (error) {
      console.error('Error loading insights:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'TrendingUp';
      case 'down':
        return 'TrendingDown';
      case 'stable':
        return 'Minus';
    }
  };

  const getTrendColor = (trend: 'up' | 'down' | 'stable', isGoodDirection = false) => {
    if (trend === 'stable') return '#6b7280';
    if (isGoodDirection) {
      return trend === 'down' ? '#10b981' : '#ef4444'; // Green for down (good), red for up (bad)
    } else {
      return trend === 'up' ? '#10b981' : '#ef4444'; // Green for up (good), red for down (bad)
    }
  };

  if (loading) {
    return (
      <>
        <Header
          title="Weekly Insights"
          className="bg-secondary"
          leftComponent={
            <Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />
          }
        />
        <View className="flex-1 justify-center items-center">
          <ThemedText className="text-gray-500">Loading insights...</ThemedText>
        </View>
      </>
    );
  }

  if (!insights) {
    return (
      <>
        <Header
          title="Weekly Insights"
          className="bg-secondary"
          leftComponent={
            <Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />
          }
        />
        <View className="flex-1 justify-center items-center">
          <ThemedText className="text-gray-500">Unable to load insights</ThemedText>
        </View>
      </>
    );
  }

  return (
    <>
      <Header
        title="Weekly Insights"
        className="bg-secondary"
        leftComponent={
          <Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />
        }
        rightComponents={[
          <Icon
            key="refresh"
            name="RefreshCw"
            size={24}
            className="text-light-text dark:text-dark-text"
            onPress={loadInsights}
          />,
        ]}
      />

      <ThemedScroller className="flex-1">
        {/* Header Section */}
        <View className="px-4 py-6 bg-secondary">
          <Section
            title="Your Week at a Glance"
            subtitle="Based on your scanning activity"
            titleSize="3xl"
            className="mb-0"
          />
        </View>

        {/* Chart Cards */}
        <View className="px-4 mt-6">
          {/* Sugar Per Serving - Line Chart */}
          <SmallChartCard
            title="Avg Sugar Per Serving"
            subtitle="Past 7 days"
            data={insights.avgSugarPerServing.weeklyData}
            lineColor={getTrendColor(insights.avgSugarPerServing.trend, true)}
            value={insights.avgSugarPerServing.currentWeekAvg.toString()}
            unit="g"
            height={100}
          />

          {/* Ultra-Processed Percentage - Circle Chart */}
          <View className="mt-4">
            <SmallCircleCard
              title="Ultra-Processed Foods"
              subtitle={`${insights.ultraProcessedPercentage.ultraProcessedCount} of ${insights.ultraProcessedPercentage.totalProducts} products scanned`}
              percentage={insights.ultraProcessedPercentage.percentage}
              circleColor={
                insights.ultraProcessedPercentage.percentage > 30 ? '#ef4444' : '#10b981'
              }
              size={90}
            />
          </View>

          {/* Categories Scanned - Bar Chart */}
          <View className="mt-4">
            <View className="bg-secondary rounded-lg p-4">
              <ThemedText className="font-bold text-xl mb-1">Categories Scanned</ThemedText>
              <ThemedText className="text-sm opacity-50 mb-4">
                {insights.categoriesScanned.totalScans} total scans this week
              </ThemedText>

              <BarChartCard
                data={insights.categoriesScanned.scanCounts}
                labels={insights.categoriesScanned.categories}
                showXAxis
                showYAxis
                barColor="#10b981"
                height={180}
              />

              <View className="flex-row justify-between items-center mt-4 pt-4 border-t border-border">
                <View>
                  <ThemedText className="text-sm opacity-60">Most Scanned</ThemedText>
                  <ThemedText className="font-semibold">
                    {insights.categoriesScanned.mostScannedCategory}
                  </ThemedText>
                </View>
                <Icon name="ChevronRight" size={20} className="opacity-30" />
              </View>
            </View>
          </View>

          {/* Coach Note */}
          <View className="mt-6 mb-8">
            <View
              className={`p-4 rounded-xl ${
                insights.coachNote.type === 'positive'
                  ? 'bg-green-50 dark:bg-green-900/20'
                  : insights.coachNote.type === 'improvement'
                    ? 'bg-amber-50 dark:bg-amber-900/20'
                    : 'bg-blue-50 dark:bg-blue-900/20'
              }`}
            >
              <View className="flex-row items-center mb-3">
                <View
                  className={`w-8 h-8 rounded-full items-center justify-center mr-3 ${
                    insights.coachNote.type === 'positive'
                      ? 'bg-green-100 dark:bg-green-800'
                      : insights.coachNote.type === 'improvement'
                        ? 'bg-amber-100 dark:bg-amber-800'
                        : 'bg-blue-100 dark:bg-blue-800'
                  }`}
                >
                  <Icon
                    name={
                      insights.coachNote.type === 'positive'
                        ? 'CheckCircle'
                        : insights.coachNote.type === 'improvement'
                          ? 'AlertCircle'
                          : 'Info'
                    }
                    size={16}
                    className={`${
                      insights.coachNote.type === 'positive'
                        ? 'text-green-600 dark:text-green-300'
                        : insights.coachNote.type === 'improvement'
                          ? 'text-amber-600 dark:text-amber-300'
                          : 'text-blue-600 dark:text-blue-300'
                    }`}
                  />
                </View>
                <ThemedText
                  className={`font-semibold text-lg ${
                    insights.coachNote.type === 'positive'
                      ? 'text-green-800 dark:text-green-200'
                      : insights.coachNote.type === 'improvement'
                        ? 'text-amber-800 dark:text-amber-200'
                        : 'text-blue-800 dark:text-blue-200'
                  }`}
                >
                  {insights.coachNote.title}
                </ThemedText>
              </View>

              <ThemedText
                className={`text-sm leading-relaxed ${
                  insights.coachNote.type === 'positive'
                    ? 'text-green-700 dark:text-green-300'
                    : insights.coachNote.type === 'improvement'
                      ? 'text-amber-700 dark:text-amber-300'
                      : 'text-blue-700 dark:text-blue-300'
                }`}
              >
                {insights.coachNote.message}
              </ThemedText>
            </View>
          </View>
        </View>
      </ThemedScroller>
    </>
  );
}
