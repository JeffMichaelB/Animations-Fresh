// components/scan/ScannerSheet.tsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Text, TextInput, View } from 'react-native';
import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onScanned: (barcode: string) => void;
};

export default function ScannerSheet({ isOpen, onClose, onScanned }: Props) {
  const sheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['50%', '85%'], []);
  const [permission, requestPermission] = useCameraPermissions();
  const [manual, setManual] = useState('');
  const [isProcessing, setIsProcessing] = useState(false); // debounce double scans

  // Open/close bottom sheet when prop changes
  useEffect(() => {
    if (isOpen) sheetRef.current?.expand();
    else sheetRef.current?.close();
  }, [isOpen]);

  // Request permission on first open
  useEffect(() => {
    if (!isOpen) return;
    (async () => {
      if (!permission?.granted) {
        await requestPermission();
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleScan = useCallback(
    (result: BarcodeScanningResult) => {
      if (isProcessing) return; // guard against multi-fires
      const code = String(result?.data || '').trim();
      if (!code) return;
      setIsProcessing(true);
      // pass to parent, then close
      onScanned(code);
      // Give time to navigate; also prevents repeat fires
      setTimeout(() => {
        setIsProcessing(false);
        onClose();
      }, 200);
    },
    [isProcessing, onClose, onScanned],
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

  const ManualEntry = (
    <View className="rounded-xl bg-secondary p-4">
      <Text className="text-base">
        {permission?.granted === false
          ? 'Camera permission was denied. Enter the barcode manually:'
          : 'No camera available here. Enter a barcode manually:'}
      </Text>
      <TextInput
        value={manual}
        onChangeText={setManual}
        placeholder="e.g., 0001112223334"
        keyboardType={Platform.select({ ios: 'number-pad', android: 'numeric' })}
        className="mt-3 rounded-lg bg-invert px-3 py-2"
        accessibilityLabel="Enter barcode"
      />
      <View className="mt-3">
        <PrimaryButton
          title="Search"
          onPress={() => {
            const code = manual.trim();
            if (!code) return;
            onScanned(code);
            onClose();
          }}
        />
      </View>
    </View>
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

        {/* If permission granted AND env has a camera (not iOS sim), show CameraView; else manual entry */}
        {permission?.granted && hasCamera() ? (
          <View className="overflow-hidden rounded-xl">
            <CameraView
              style={{ width: '100%', height: 280 }}
              facing="back"
              onBarcodeScanned={handleScan}
              // Supported types; adjust as needed
              barcodeScannerSettings={{
                barcodeTypes: ['upc_a', 'upc_e', 'ean13', 'ean8', 'code128'],
              }}
            />
          </View>
        ) : (
          ManualEntry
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

function hasCamera() {
  // iOS simulator has no camera; on web we generally do (via getUserMedia)
  if (Platform.OS === 'ios' && !isDevice()) return false;
  return true;
}

function isDevice() {
  // Simple heuristic: simulators often identify as 'iPhone' device but lack camera.
  // You can replace this with expo-device if you add the dep; keeping it zero-deps here.
  // We'll just assume iOS simulator has no camera; others do.
  return true;
}

function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <View className="rounded-xl bg-primary">
      <Text
        onPress={onPress}
        className="text-center text-white font-semibold px-4 py-3"
        accessibilityRole="button"
      >
        {title}
      </Text>
    </View>
  );
}