import React, { useState } from 'react';
import { View, Image, TouchableOpacity, Alert } from 'react-native';
import ThemedText from '@/components/ThemedText';
import ThemedScroller from '@/components/ThemeScroller';
import Header from '@/components/Header';
import { Button } from '@/components/Button';
import Icon from '@/components/Icon';
import { router, useLocalSearchParams } from 'expo-router';

interface CaptureScreenProps {}

export default function CaptureScreen() {
  const params = useLocalSearchParams();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageSource, setImageSource] = useState<'camera' | 'gallery' | null>(null);

  // Mock image URLs for demo purposes
  const mockImages = [
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1574097656146-0b43b7660cb6?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=300&fit=crop'
  ];

  const handleTakePhoto = async () => {
    try {
      // TODO: Integrate with actual camera
      // For now, simulate taking a photo by using a mock image
      Alert.alert(
        'Camera Placeholder',
        'In a real implementation, this would open the camera. For now, we\'ll use a mock image.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'OK', 
            onPress: () => {
              setSelectedImage(mockImages[0]);
              setImageSource('camera');
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const handlePickImage = async () => {
    try {
      // TODO: Integrate with actual image picker
      // For now, simulate picking an image by using a mock image
      Alert.alert(
        'Photo Library Placeholder',
        'In a real implementation, this would open the photo library. For now, we\'ll use a mock image.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'OK', 
            onPress: () => {
              setSelectedImage(mockImages[1]);
              setImageSource('gallery');
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleUseMockImage = (imageUrl: string, index: number) => {
    setSelectedImage(imageUrl);
    setImageSource('gallery');
  };

  const handleContinue = () => {
    if (selectedImage) {
      // Navigate to review screen with the selected image
      router.push({
        pathname: '/ocr/review',
        params: { 
          imageUri: selectedImage,
          source: imageSource || 'gallery'
        }
      });
    }
  };

  const handleRetake = () => {
    setSelectedImage(null);
    setImageSource(null);
  };

  return (
    <>
      <Header
        title="Capture Label"
        className="bg-secondary"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <Icon name="ArrowLeft" size={24} className="text-light-text dark:text-dark-text" />
          </TouchableOpacity>
        }
      />

      <ThemedScroller className="flex-1">
        <View className="px-4 py-6">
          {!selectedImage ? (
            <>
              {/* Instructions */}
              <View className="mb-6">
                <ThemedText className="text-xl font-semibold mb-2">
                  Capture Product Label
                </ThemedText>
                <ThemedText className="text-gray-600 dark:text-gray-400">
                  Take a clear photo of the nutrition label or ingredients list. 
                  Make sure the text is readable and well-lit.
                </ThemedText>
              </View>

              {/* Camera/Photo Options */}
              <View className="mb-6">
                <View className="flex-row gap-4 mb-4">
                  <Button
                    title="Take Photo"
                    iconStart="Camera"
                    variant="primary"
                    className="flex-1"
                    onPress={handleTakePhoto}
                  />
                  <Button
                    title="Choose from Library"
                    iconStart="Image"
                    variant="outline"
                    className="flex-1"
                    onPress={handlePickImage}
                  />
                </View>
              </View>

              {/* Demo Images */}
              <View className="mb-6">
                <ThemedText className="text-lg font-semibold mb-3">
                  Or try these demo images:
                </ThemedText>
                <View className="flex-row gap-3">
                  {mockImages.map((imageUrl, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleUseMockImage(imageUrl, index)}
                      className="flex-1 rounded-lg overflow-hidden border border-border"
                    >
                      <Image
                        source={{ uri: imageUrl }}
                        className="w-full h-24"
                        resizeMode="cover"
                      />
                      <View className="p-2 bg-secondary">
                        <ThemedText className="text-xs text-center">
                          Demo {index + 1}
                        </ThemedText>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Tips */}
              <View className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
                <View className="flex-row items-center mb-2">
                  <Icon name="Lightbulb" size={16} className="mr-2 text-blue-600 dark:text-blue-400" />
                  <ThemedText className="font-semibold text-blue-800 dark:text-blue-200">
                    Tips for better results
                  </ThemedText>
                </View>
                <View className="ml-6">
                  <ThemedText className="text-sm text-blue-700 dark:text-blue-300 mb-1">
                    • Ensure good lighting
                  </ThemedText>
                  <ThemedText className="text-sm text-blue-700 dark:text-blue-300 mb-1">
                    • Hold camera steady and close
                  </ThemedText>
                  <ThemedText className="text-sm text-blue-700 dark:text-blue-300 mb-1">
                    • Capture the entire label
                  </ThemedText>
                  <ThemedText className="text-sm text-blue-700 dark:text-blue-300">
                    • Avoid shadows and glare
                  </ThemedText>
                </View>
              </View>
            </>
          ) : (
            <>
              {/* Image Preview */}
              <View className="mb-6">
                <ThemedText className="text-xl font-semibold mb-4">
                  Image Preview
                </ThemedText>
                <View className="rounded-lg overflow-hidden border border-border">
                  <Image
                    source={{ uri: selectedImage }}
                    className="w-full h-80"
                    resizeMode="contain"
                  />
                </View>
                <View className="flex-row items-center justify-center mt-3">
                  <Icon 
                    name={imageSource === 'camera' ? 'Camera' : 'Image'} 
                    size={16} 
                    className="mr-2 opacity-60" 
                  />
                  <ThemedText className="text-sm opacity-60">
                    {imageSource === 'camera' ? 'Captured from camera' : 'Selected from library'}
                  </ThemedText>
                </View>
              </View>

              {/* Action Buttons */}
              <View className="flex-row gap-4">
                <Button
                  title="Retake"
                  iconStart="RotateCcw"
                  variant="outline"
                  className="flex-1"
                  onPress={handleRetake}
                />
                <Button
                  title="Continue"
                  iconStart="ArrowRight"
                  variant="primary"
                  className="flex-1"
                  onPress={handleContinue}
                />
              </View>

              {/* Processing Info */}
              <View className="mt-6 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
                <View className="flex-row items-center">
                  <Icon name="Zap" size={16} className="mr-2 text-amber-600" />
                  <ThemedText className="text-sm text-gray-700 dark:text-gray-300">
                    Image will be processed using OCR to extract nutrition information
                  </ThemedText>
                </View>
              </View>
            </>
          )}
        </View>
      </ThemedScroller>
    </>
  );
}
