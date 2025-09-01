import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, Linking } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { useThemeColors } from '../app/contexts/ThemeColors';
import { showError } from '../lib/toast';
import ThemedText from './ThemedText';
import Icon from './Icon';
import { Button } from './Button';

interface BarcodeScannerProps {
  isVisible: boolean;
  onClose: () => void;
  onBarcodeScanned: (barcode: string) => void;
}

export default function BarcodeScanner({ isVisible, onClose, onBarcodeScanned }: BarcodeScannerProps) {
  const colors = useThemeColors();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (isVisible) {
      requestCameraPermission();
    }
  }, [isVisible]);

  const requestCameraPermission = async () => {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    const granted = status === 'granted';
    setHasPermission(granted);
    
    if (!granted && status === 'denied') {
      showError('Camera permission is required to scan barcodes. Please enable it in settings.');
    }
  };

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    if (scanned) return;
    
    setScanned(true);
    onBarcodeScanned(data);
    onClose();
  };

  const openAppSettings = () => {
    Linking.openSettings();
  };

  const resetScanner = () => {
    setScanned(false);
  };

  if (!isVisible) {
    return null;
  }

  if (hasPermission === null) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ThemedText style={{ color: 'white' }}>Requesting camera permission...</ThemedText>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View className="flex-1 bg-black items-center justify-center p-6">
        <View className="bg-white rounded-xl p-6 max-w-sm w-full items-center">
          <Icon name="Camera" size={48} color={colors.text} className="mb-4" />
          <ThemedText className="text-xl font-bold mb-3 text-center">Camera Access Needed</ThemedText>
          <ThemedText className="text-center text-sm opacity-70 mb-6">
            To scan barcodes, please allow camera access in your device settings.
          </ThemedText>
          <View className="w-full gap-3">
            <Button
              title="Open Settings"
              variant="primary"
              onPress={openAppSettings}
            />
            <Button
              title="Cancel"
              variant="ghost"
              onPress={onClose}
            />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      {/* Header */}
      <View 
        className="flex-row items-center justify-between p-4 pt-12"
        style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      >
        <ThemedText style={{ color: 'white' }} className="text-lg font-semibold">
          Scan Barcode
        </ThemedText>
        <TouchableOpacity onPress={onClose} className="p-2">
          <Icon name="X" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Scanner */}
      <View className="flex-1">
        <BarCodeScanner
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={{ flex: 1 }}
        />
        
        {/* Scanner Overlay */}
        <View className="absolute inset-0 items-center justify-center">
          <View 
            className="w-64 h-64 border-2 border-white rounded-lg"
            style={{ borderStyle: 'dashed' }}
          />
          <ThemedText 
            style={{ color: 'white' }} 
            className="mt-4 text-center px-6"
          >
            Position the barcode within the frame
          </ThemedText>
        </View>
      </View>

      {/* Bottom Actions */}
      <View 
        className="p-6"
        style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      >
        {scanned && (
          <View className="mb-4">
            <Button
              title="Scan Again"
              variant="outline"
              onPress={resetScanner}
            />
          </View>
        )}
        <Button
          title="Cancel"
          variant="ghost"
          onPress={onClose}
        />
      </View>
    </View>
  );
}
