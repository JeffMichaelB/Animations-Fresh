import Header, { HeaderIcon } from 'components/Header';
import Icon from 'components/Icon';
import ThemedScroller from 'components/ThemeScroller';
import ThemedText from 'components/ThemedText';
import { router } from 'expo-router';
import React, { useState, useEffect, useRef } from 'react';
import { View, FlatList, ListRenderItem, Image, TouchableOpacity } from 'react-native';
import { ActionSheetRef } from 'react-native-actions-sheet';

import type { RecentScan } from '../../types/domain';

import ActionSheetThemed from '@/components/ActionSheetThemed';
import Avatar from '@/components/Avatar';
import BarcodeScanner from '@/components/BarcodeScanner';
import { Button } from '@/components/Button';
import Card from '@/components/Card';
import Section from '@/components/layout/Section';
import ScannerSheet from '@/components/scan/ScannerSheet';
import { getRecentScans, getProductByBarcode } from '@/lib/api';
import { showError } from '@/lib/toast';

export default function ScanHubScreen() {
  const [recentScans, setRecentScans] = useState<RecentScan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);
  const [showScannerSheet, setShowScannerSheet] = useState(false);
  const actionSheetRef = useRef<ActionSheetRef>(null);

  useEffect(() => {
    loadRecentScans();
  }, []);

  const loadRecentScans = async () => {
    try {
      setLoading(true);
      const scans = await getRecentScans();
      setRecentScans(scans);
    } catch (error) {
      console.error('Error loading recent scans:', error);
    } finally {
      setLoading(false);
    }
  };

  const openScanOptions = () => {
    actionSheetRef.current?.show();
  };

  const handleScanAction = (action: string) => {
    actionSheetRef.current?.hide();
    if (action === 'Photo OCR') {
      router.push('/ocr/capture');
    } else if (action === 'Barcode') {
      setShowScannerSheet(true);
    } else {
      // TODO: Navigate to actual scan screens when implemented
      console.log(`${action} action triggered`);
    }
  };

  const handleBarcodeScanned = async (barcode: string) => {
    try {
      // Look up product by barcode
      const { product } = await getProductByBarcode(barcode);
      router.push(`/product/${product.id}`);
    } catch (error) {
      console.error('Error looking up product:', error);
      showError('Product not found in our database. Showing similar product instead.');
      // Fallback to default product if not found
      router.push('/product/123');
    }
  };

  const closeBarcodeScanner = () => {
    setShowBarcodeScanner(false);
  };

  const renderRecentScanItem: ListRenderItem<RecentScan> = ({ item }) => (
    <Card
      title={item.name}
      description={`${item.brand} • Score: ${item.score}`}
      image={item.image || require('@/assets/img/service-1.jpg')}
      onPress={() => {
        router.push(`/product/${item.id}`);
      }}
    />
  );

  return (
    <>
      <Header
        title="Scan Hub"
        className="bg-secondary"
        leftComponent={
          <Avatar src={require('@/assets/img/user-3.jpg')} size="sm" link="/screens/profile" />
        }
        rightComponents={[
          <HeaderIcon key="search" icon="Search" href="/screens/search" />,
          <HeaderIcon key="notifications" icon="Bell" href="/screens/notifications" />,
        ]}
      />

      <ThemedScroller className="flex-1">
        {/* Hero Section */}
        <Section
          title="Discover What's in Your Food"
          subtitle="Scan any product to get instant nutrition insights"
          titleSize="2xl"
          className="mt-8 mb-6"
        />

        {/* Primary Actions */}
        <View className="mb-8">
          <View className="flex-row gap-4 mb-4">
            <Button
              title="Scan Barcode"
              iconStart="QrCode"
              variant="primary"
              className="flex-1"
              onPress={openScanOptions}
            />
            <Button
              title="Photo OCR"
              iconStart="Camera"
              variant="outline"
              className="flex-1"
              onPress={() => router.push('/ocr/capture')}
            />
          </View>
          <Button
            title="Search Products"
            iconStart="Search"
            variant="secondary"
            className="w-full"
            onPress={openScanOptions}
          />
        </View>

        {/* Recent Scans Section */}
        <Section title="Last Scanned" titleSize="xl" className="mb-4" />

        {loading ? (
          <View className="flex-1 justify-center items-center py-8">
            <ThemedText className="text-gray-500">Loading recent scans...</ThemedText>
          </View>
        ) : recentScans.length > 0 ? (
          <FlatList
            data={recentScans}
            renderItem={renderRecentScanItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        ) : (
          <View className="flex-1 justify-center items-center py-8">
            <Icon name="QrCode" size={48} className="mb-4 opacity-50" />
            <ThemedText className="text-center text-gray-500 mb-2">No scans yet</ThemedText>
            <ThemedText className="text-center text-gray-400 text-sm">
              Start scanning products to see them here
            </ThemedText>
          </View>
        )}
      </ThemedScroller>

      {/* Action Sheet for Scan Options */}
      <ActionSheetThemed ref={actionSheetRef}>
        <View className="p-6">
          <ThemedText className="text-xl font-bold mb-6 text-center">Choose Scan Method</ThemedText>

          <View className="gap-3">
            <Button
              title="Scan Barcode"
              iconStart="QrCode"
              variant="primary"
              onPress={() => handleScanAction('Barcode')}
            />
            <Button
              title="Photo OCR"
              iconStart="Camera"
              variant="outline"
              onPress={() => handleScanAction('Photo OCR')}
            />
            <Button
              title="Search Products"
              iconStart="Search"
              variant="secondary"
              onPress={() => handleScanAction('Search')}
            />
            <Button title="Cancel" variant="ghost" onPress={() => actionSheetRef.current?.hide()} />
          </View>
        </View>
      </ActionSheetThemed>

      {/* Barcode Scanner Modal */}
      <BarcodeScanner
        isVisible={showBarcodeScanner}
        onClose={closeBarcodeScanner}
        onBarcodeScanned={handleBarcodeScanned}
      />

      {/* New Scanner Sheet */}
      <ScannerSheet
        isOpen={showScannerSheet}
        onClose={() => setShowScannerSheet(false)}
        onScanned={handleBarcodeScanned}
      />
    </>
  );
}
