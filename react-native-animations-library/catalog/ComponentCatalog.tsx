// Component Catalog - Visual browser for all available components
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

// Component categories and their components
const COMPONENT_CATEGORIES = {
  'Navigation & Headers': [
    { name: 'Instagram Header', component: 'InstagramHeader', app: 'instagram' },
    { name: 'WhatsApp Large Title', component: 'WhatsAppLargeTitle', app: 'whatsapp' },
    { name: 'Shopify Shared Header', component: 'ShopifySharedHeader', app: 'shopify' },
  ],
  'Onboarding & Tutorials': [
    { name: 'Alma Onboarding Carousel', component: 'AlmaOnboardingCarousel', app: 'alma' },
    { name: 'Slack Catch-up Gesture', component: 'SlackCatchUpGesture', app: 'slack' },
    { name: 'Apple Invites Welcome', component: 'AppleInvitesWelcome', app: 'apple-invites' },
  ],
  'Lists & Content': [
    { name: 'Pinterest Masonry List', component: 'PinterestMasonryList', app: 'pinterest' },
    { name: 'Instagram Carousel', component: 'InstagramCarousel', app: 'instagram' },
    { name: 'Gmail Content List', component: 'GmailContentList', app: 'gmail' },
  ],
  'Interactive Elements': [
    { name: 'ColorsApp Color Picker', component: 'ColorPicker', app: 'colorsapp' },
    { name: 'Discord Custom Button', component: 'DiscordCustomButton', app: 'discord' },
    { name: 'ColorsApp Theme Toggle', component: 'ThemeToggle', app: 'colorsapp' },
  ],
  'Settings & Preferences': [
    { name: 'Queue Custom Switch', component: 'QueueCustomSwitch', app: 'queue' },
    { name: 'Discord Language Selector', component: 'DiscordLanguageSelector', app: 'discord' },
    { name: 'Discord Settings Panel', component: 'DiscordSettingsPanel', app: 'discord' },
  ],
  'Social & Communication': [
    { name: 'Threads Profile Image', component: 'ThreadsProfileImage', app: 'threads' },
    { name: 'WhatsApp Chat Interface', component: 'WhatsAppChatInterface', app: 'whatsapp' },
    { name: 'X (Twitter) Home Post', component: 'XHomePost', app: 'x' },
  ],
  'Productivity & Tools': [
    { name: 'Raycast Search Interface', component: 'RaycastSearchInterface', app: 'raycast' },
    { name: 'Linear Issues List', component: 'LinearIssuesList', app: 'linear' },
    { name: 'Opal Timer Interface', component: 'OpalTimerInterface', app: 'opal' },
  ],
  'E-commerce & Business': [
    { name: 'Shopify Tab Navigation', component: 'ShopifyTabNavigation', app: 'shopify' },
    { name: 'LinkedIn Professional Header', component: 'LinkedInProfessionalHeader', app: 'linkedin' },
    { name: 'GitHub Profile Header', component: 'GitHubProfileHeader', app: 'github' },
  ],
};

export function ComponentCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('Navigation & Headers');
  const [selectedComponent, setSelectedComponent] = useState(null);

  const categories = Object.keys(COMPONENT_CATEGORIES);
  const currentComponents = COMPONENT_CATEGORIES[selectedCategory] || [];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Component Catalog</Text>
        <Text style={styles.subtitle}>Browse 60+ animation components from 24 popular apps</Text>
      </View>

      {/* Category Selection */}
      <ScrollView horizontal style={styles.categoryScroll} showsHorizontalScrollIndicator={false}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive
            ]}
            onPress={() => {
              setSelectedCategory(category);
              setSelectedComponent(null);
            }}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === category && styles.categoryTextActive
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.content}>
        {/* Component List */}
        <View style={styles.sidebar}>
          <Text style={styles.sidebarTitle}>
            {selectedCategory} ({currentComponents.length} components)
          </Text>
          <ScrollView>
            {currentComponents.map((component, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.componentItem,
                  selectedComponent?.name === component.name && styles.componentItemActive
                ]}
                onPress={() => setSelectedComponent(component)}
              >
                <Text style={styles.componentName}>{component.name}</Text>
                <Text style={styles.componentApp}>from {component.app}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Component Details */}
        <View style={styles.details}>
          {selectedComponent ? (
            <View style={styles.detailsContent}>
              <Text style={styles.componentTitle}>{selectedComponent.name}</Text>
              <Text style={styles.componentApp}>from {selectedComponent.app}</Text>
              
              <View style={styles.usageSection}>
                <Text style={styles.sectionTitle}>Usage:</Text>
                <Text style={styles.codeBlock}>
{`import { ${selectedComponent.component} } from '@/animations-library';

<${selectedComponent.component} 
  // Add your props here
  title="Example"
  onPress={() => {}}
/>`}
                </Text>
              </View>

              <View style={styles.dependenciesSection}>
                <Text style={styles.sectionTitle}>Dependencies:</Text>
                <Text style={styles.dependenciesText}>
                  • react-native-reanimated{'\n'}
                  • react-native-gesture-handler{'\n'}
                  • expo-blur (if using blur effects)
                </Text>
              </View>

              <View style={styles.useCaseSection}>
                <Text style={styles.sectionTitle}>Use Cases:</Text>
                <Text style={styles.useCaseText}>
                  • {selectedCategory.toLowerCase()}{'\n'}
                  • Modern UI patterns{'\n'}
                  • Smooth animations{'\n'}
                  • Professional polish
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>Select a component to view details</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6c757d',
  },
  categoryScroll: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  categoryButtonActive: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  categoryText: {
    color: '#495057',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: 'white',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: '40%',
    backgroundColor: 'white',
    borderRightWidth: 1,
    borderRightColor: '#e9ecef',
    padding: 16,
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#212529',
  },
  componentItem: {
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    backgroundColor: '#f8f9fa',
  },
  componentItemActive: {
    backgroundColor: '#e7f3ff',
    borderColor: '#007bff',
  },
  componentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  componentApp: {
    fontSize: 12,
    color: '#6c757d',
  },
  details: {
    flex: 1,
    backgroundColor: 'white',
    padding: 24,
  },
  detailsContent: {
    flex: 1,
  },
  componentTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 8,
  },
  usageSection: {
    marginTop: 24,
    marginBottom: 24,
  },
  dependenciesSection: {
    marginBottom: 24,
  },
  useCaseSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 12,
  },
  codeBlock: {
    backgroundColor: '#f1f3f4',
    borderRadius: 8,
    padding: 16,
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#495057',
    lineHeight: 18,
  },
  dependenciesText: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
  },
  useCaseText: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 18,
    color: '#6c757d',
  },
});
