import React, { useState, useEffect } from 'react';
import { View, FlatList, ListRenderItem, Image, TouchableOpacity } from 'react-native';
import ThemedText from 'components/ThemedText';
import Icon from 'components/Icon';
import Header from 'components/Header';
import { router } from 'expo-router';
import { Chip } from '@/components/Chip';
import { ScoreChip } from '@/components/score/ScoreChip';
import { getScanHistory, ScanHistoryItem } from '@/lib/api';
import Avatar from '@/components/Avatar';

type ScoreFilter = 'all' | 'great' | 'good' | 'limit' | 'avoid';

interface FilterChipData {
  id: ScoreFilter;
  label: string;
  color: string;
  minScore?: number;
  maxScore?: number;
}

const filterChips: FilterChipData[] = [
  { id: 'all', label: 'All', color: '#6b7280' },
  { id: 'great', label: 'Great', color: '#10b981', minScore: 80, maxScore: 100 },
  { id: 'good', label: 'Good', color: '#f59e0b', minScore: 60, maxScore: 79 },
  { id: 'limit', label: 'Limit', color: '#f97316', minScore: 40, maxScore: 59 },
  { id: 'avoid', label: 'Avoid', color: '#ef4444', minScore: 0, maxScore: 39 },
];

export default function ScanHistoryScreen() {
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<ScanHistoryItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<ScoreFilter>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadScanHistory();
  }, []);

  useEffect(() => {
    filterScanHistory();
  }, [scanHistory, activeFilter]);

  const loadScanHistory = async () => {
    try {
      setLoading(true);
      const history = await getScanHistory();
      setScanHistory(history);
    } catch (error) {
      console.error('Error loading scan history:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterScanHistory = () => {
    if (activeFilter === 'all') {
      setFilteredHistory(scanHistory);
      return;
    }

    const selectedFilter = filterChips.find(chip => chip.id === activeFilter);
    if (!selectedFilter) {
      setFilteredHistory(scanHistory);
      return;
    }

    const filtered = scanHistory.filter(item => {
      const score = item.product.healthScore;
      return score >= (selectedFilter.minScore || 0) && score <= (selectedFilter.maxScore || 100);
    });

    setFilteredHistory(filtered);
  };

  const handleFilterPress = (filterId: ScoreFilter) => {
    setActiveFilter(filterId);
  };

  const formatScanDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    
    return date.toLocaleDateString();
  };

  const getScanMethodIcon = (method: string) => {
    switch (method) {
      case 'barcode': return 'QrCode';
      case 'photo': return 'Camera';
      case 'search': return 'Search';
      default: return 'Scan';
    }
  };

  const renderScanHistoryItem: ListRenderItem<ScanHistoryItem> = ({ item }) => (
    <TouchableOpacity
      onPress={() => router.push(`/product/${item.product.id}`)}
      className="flex-row items-center p-4 bg-background border-b border-border"
      activeOpacity={0.7}
    >
      {/* Product Image */}
      <Image
        source={
          item.product.imageUrl 
            ? { uri: item.product.imageUrl }
            : require('@/assets/img/service-1.jpg')
        }
        className="w-16 h-16 rounded-lg mr-4"
        resizeMode="cover"
      />
      
      {/* Product Info */}
      <View className="flex-1">
        <View className="flex-row items-start justify-between mb-1">
          <View className="flex-1 mr-3">
            <ThemedText className="text-base font-semibold mb-1" numberOfLines={1}>
              {item.product.name}
            </ThemedText>
            <ThemedText className="text-sm text-gray-600 dark:text-gray-400 mb-2" numberOfLines={1}>
              {item.product.brand} • {item.product.category}
            </ThemedText>
          </View>
          <ScoreChip score={item.product.healthScore} showLabel={false} />
        </View>
        
        {/* Scan Details */}
        <View className="flex-row items-center">
          <Icon 
            name={getScanMethodIcon(item.scanMethod)} 
            size={12} 
            className="mr-1 opacity-60"
          />
          <ThemedText className="text-xs text-gray-500 mr-3">
            {item.scanMethod}
          </ThemedText>
          <ThemedText className="text-xs text-gray-500">
            {formatScanDate(item.scannedAt)}
          </ThemedText>
        </View>
      </View>
      
      {/* Chevron */}
      <Icon name="ChevronRight" size={16} className="ml-2 opacity-30" />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <>
        <Header
          title="Scan History"
          className='bg-secondary'
          leftComponent={<Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />}
        />
        <View className="flex-1 justify-center items-center">
          <ThemedText className="text-gray-500">Loading scan history...</ThemedText>
        </View>
      </>
    );
  }

  return (
    <>
      <Header
        title="Scan History"
        className='bg-secondary'
        leftComponent={<Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />}
        rightComponents={[
          <TouchableOpacity key="search" onPress={() => router.push('/')}>
            <Icon name="Search" size={24} className="text-light-text dark:text-dark-text" />
          </TouchableOpacity>
        ]}
      />
      
      {/* Filter Chips */}
      <View className="bg-secondary border-b border-border px-4 py-3">
        <FlatList
          data={filterChips}
          renderItem={({ item }) => (
            <Chip
              key={item.id}
              label={item.label}
              isSelected={activeFilter === item.id}
              onPress={() => handleFilterPress(item.id)}
              className="mr-2"
              style={{
                backgroundColor: activeFilter === item.id ? item.color + '20' : undefined,
                borderColor: activeFilter === item.id ? item.color : undefined,
                borderWidth: 1,
              }}
            />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* Scan History List */}
      <View className="flex-1 bg-background">
        {filteredHistory.length === 0 ? (
          <View className="flex-1 justify-center items-center p-6">
            <Icon name="History" size={48} className="mb-4 opacity-50" />
            <ThemedText className="text-center text-gray-500 mb-2">
              {activeFilter === 'all' 
                ? 'No scans yet' 
                : `No ${filterChips.find(f => f.id === activeFilter)?.label.toLowerCase()} products found`
              }
            </ThemedText>
            <ThemedText className="text-center text-gray-400 text-sm">
              {activeFilter === 'all' 
                ? 'Start scanning products to see them here' 
                : 'Try changing the filter or scan more products'
              }
            </ThemedText>
          </View>
        ) : (
          <>
            {/* Results Counter */}
            <View className="px-4 py-3 bg-secondary border-b border-border">
              <ThemedText className="text-sm text-gray-600 dark:text-gray-400">
                {filteredHistory.length} {filteredHistory.length === 1 ? 'scan' : 'scans'}
                {activeFilter !== 'all' && ` • ${filterChips.find(f => f.id === activeFilter)?.label} products`}
              </ThemedText>
            </View>
            
            <FlatList
              data={filteredHistory}
              renderItem={renderScanHistoryItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </>
        )}
      </View>
    </>
  );
}

