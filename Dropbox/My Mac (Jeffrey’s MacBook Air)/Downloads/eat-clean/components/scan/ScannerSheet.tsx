import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Text, TextInput, View } from 'react-native';

// Try to optionally load expo-barcode-scanner if present.
// If not installed yet, we fall back to manual UPC entry.
let BarCodeScanner: any;
let requestPermissionsAsync: (() => Promise<{ status: string }>) | undefined;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mod = require('expo-barcode-scanner');
  BarCodeScanner = mod.BarCodeScanner;
  requestPermissionsAsync = mod.requestPermissionsAsync;
} catch (e) {
  // module not available — we'll show manual entry only
}

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onScanned: (barcode: string) => void;
};

export default function ScannerSheet({ isOpen, onClose, onScanned }: Props) {
  const sheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['50%', '85%'], []);
  const [permission, setPermission] = useState<'unknown' | 'granted' | 'denied'>('unknown');
  const [manual, setManual] = useState('');

  useEffect(() => {
    (async () => {
      if (!requestPermissionsAsync) {
        setPermission('denied'); // camera scanner not available
        return;
      }
      const { status } = await requestPermissionsAsync();
      setPermission(status === 'granted' ? 'granted' : 'denied');
    })();
  }, []);

  useEffect(() => {
    if (isOpen) sheetRef.current?.expand();
    else sheetRef.current?.close();
  }, [isOpen]);

  const handleScan = useCallback(
    ({ data }: { data: string }) => {
      if (!data) return;
      onScanned(String(data));
      onClose();
    },
    [onScanned, onClose],
  );

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        pressBehavior="close"
        appearsOnIndex={0}
        disappearsOnIndex={-1}
      />
    ),
    [],
  );

  return (
    <BottomSheet
      ref={sheetRef}
      index={isOpen ? 0 : -1}
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={onClose}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={{ backgroundColor: '#999' }}
    >
      <View className="px-global">
        <Text className="text-lg font-semibold mb-2">Scan a barcode</Text>
        {BarCodeScanner && permission === 'granted' ? (
          <View className="overflow-hidden rounded-xl">
            <BarCodeScanner
              style={{ width: '100%', height: 280 }}
              onBarCodeScanned={handleScan}
              barCodeTypes={[
                BarCodeScanner.Constants.BarCodeType.ean13,
                BarCodeScanner.Constants.BarCodeType.ean8,
                BarCodeScanner.Constants.BarCodeType.upc_a,
                BarCodeScanner.Constants.BarCodeType.upc_e,
                BarCodeScanner.Constants.BarCodeType.code128,
              ]}
            />
          </View>
        ) : (
          <View className="rounded-xl bg-secondary p-4">
            <Text className="text-base">
              {requestPermissionsAsync
                ? 'Camera permission was denied. Enter the barcode manually:'
                : 'Camera scanner is not installed yet. Enter a barcode manually:'}
            </Text>
            <TextInput
              value={manual}
              onChangeText={setManual}
              placeholder="e.g., 0001112223334"
              keyboardType={Platform.select({ ios: 'number-pad', android: 'numeric' })}
              className="mt-3 rounded-lg bg-invert px-3 py-2"
              accessibilityLabel="Enter barcode manually"
              accessibilityHint="Type the product barcode numbers to search"
            />
            <View className="mt-3">
              <PrimaryButton
                title="Search"
                onPress={() => {
                  if (!manual.trim()) return;
                  onScanned(manual.trim());
                  onClose();
                }}
              />
            </View>
          </View>
        )}

        <View className="mt-4">
          <Text className="text-sm opacity-70">
            Tips: Align the barcode within the frame; good lighting helps.
          </Text>
        </View>
      </View>
    </BottomSheet>
  );
}

function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <View
      className="rounded-xl bg-primary"
      accessibilityRole="button"
      accessibilityLabel={title}
      accessible
    >
      <Text onPress={onPress} className="text-center text-white font-semibold px-4 py-3">
        {title}
      </Text>
    </View>
  );
}
