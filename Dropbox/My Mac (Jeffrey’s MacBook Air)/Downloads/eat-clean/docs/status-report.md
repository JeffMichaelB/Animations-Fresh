# Project Status Report

*Generated: 2024-12-22*

## Overview

- **App Name**: Caloria (KidSmart Food Scoring MVP)
- **Expo SDK**: 53.0.22
- **React**: 19.0.0
- **React Native**: 0.79.5
- **Purpose**: Health food scoring app for children using KidSmart scoring algorithm

### Git Status
- **Current Branch**: main
- **Latest Tag**: v1.0-MVP-mocks
- **Recent Commits**:
  ```
  1a8bfaa | fix(scripts): use expo-doctor instead of expo doctor | DrSir007 | 2025-09-01
  e1830ac | chore(scripts): maintenance helper | DrSir007 | 2025-09-01
  b164ed3 | chore(ux): global error boundary and error toasts | DrSir007 | 2025-09-01
  ae0480b | chore(data): add data source flag and adapter shim | DrSir007 | 2025-09-01
  b71cb8f | feat(scan): barcode scanner MVP (expo-barcode-scanner) | DrSir007 | 2025-09-01
  ```

## Build & Health

### Tool Versions
- **Expo CLI**: 0.24.21
- **TypeScript**: 5.8.3

### Health Check Results

**TypeScript**: ✅ 0 errors  
**ESLint**: ✅ 0 errors, 228 warnings (mostly unused imports/console.log statements)  

**Expo Doctor**: ⚠️ 1 check failed
- Issues: Untested/unmaintained packages for New Architecture:
  - `react-native-chart-kit` (unmaintained)
  - `react-native-navigation-bar-color` (unmaintained)
  - No metadata for: `@react-native-community/viewpager`, `expo-barcode-scanner`, `react-native-css-interop`, `react-native-wheel-picker-expo`

## Dependencies

### Key Libraries

| Package | Version | Notes |
|---------|---------|-------|
| **Core** | | |
| expo | 53.0.22 | ✅ Latest stable |
| expo-router | ~5.1.5 | ✅ File-based routing |
| react | 19.0.0 | ✅ Latest |
| react-native | 0.79.5 | ✅ Latest |
| **Styling** | | |
| nativewind | ^4.1.23 | ✅ Tailwind for RN |
| tailwindcss | ^3.3.2 | ✅ CSS framework |
| **Navigation** | | |
| @react-navigation/bottom-tabs | ^7.2.0 | ✅ Tab navigation |
| @react-navigation/drawer | ^7.1.1 | ✅ Drawer navigation |
| **UI Components** | | |
| @gorhom/bottom-sheet | ^5.2.4 | ✅ Bottom sheets |
| @shopify/flash-list | 1.7.6 | ✅ Performant lists |
| lucide-react-native | ^0.511.0 | ✅ Icons |
| **Charts/Data Viz** | | |
| react-native-chart-kit | ^6.12.0 | ⚠️ Unmaintained |
| victory-native | ^37.3.6 | ✅ Chart library |
| **Scanner/Camera** | | |
| expo-barcode-scanner | ^13.0.1 | ✅ Barcode scanning |
| expo-image-picker | ~16.1.4 | ✅ Image capture |

### Potentially Outdated/Problematic
- `react-native-chart-kit` - Unmaintained, consider migrating to `victory-native`
- `react-native-navigation-bar-color` - Unmaintained
- `@react-native-community/viewpager` - Legacy package

## Navigation Map

```
app/
├── _layout.tsx                    # Root layout
├── (drawer)/
│   ├── _layout.tsx               # Drawer layout
│   └── (tabs)/
│       ├── _layout.tsx           # Tab layout
│       ├── index.tsx             # Scan tab (home)
│       ├── history.tsx           # Scan history
│       ├── insights.tsx          # Weekly insights
│       └── top-picks.tsx         # Top products by category
├── product/
│   ├── [id].tsx                  # Product detail page
│   └── [id]/
│       └── compare.tsx           # Product comparison (NEW)
├── ocr/
│   ├── capture.tsx               # OCR photo capture
│   └── review.tsx                # OCR text review
├── screens/                      # Legacy template screens
├── constants/                    # App constants
├── contexts/                     # React contexts
├── hooks/                        # Custom hooks
└── types/
    └── domain.ts                 # Shared domain types (NEW)
```

### Navigation Architecture
- **Stack**: Root navigation (expo-router)
- **Drawer**: Main app wrapper with profile access
- **Tabs**: Primary navigation (Scan, History, Top Picks, Insights)
- **Dynamic Routes**: `/product/[id]`, `/product/[id]/compare`

### Mermaid Navigation Diagram

```mermaid
graph TD
    A[Root Layout] --> B[Drawer Layout]
    B --> C[Tab Layout]
    C --> D[Scan Hub - index.tsx]
    C --> E[History - history.tsx]
    C --> F[Top Picks - top-picks.tsx]
    C --> G[Insights - insights.tsx]
    
    D --> H[Product Detail - [id].tsx]
    H --> I[Compare - [id]/compare.tsx]
    
    D --> J[OCR Capture]
    J --> K[OCR Review]
    
    D --> L[Scanner Sheet]
    
    B --> M[Profile Screens]
    M --> N[Settings/Help/etc]
```

## Screens Implemented

### Core Tabs (All use mock data)
- **Scan Hub** (`index.tsx`) - Barcode scanner, recent scans, OCR entry point
- **History** (`history.tsx`) - Scan history with score filtering
- **Top Picks** (`top-picks.tsx`) - Best products by category
- **Insights** (`insights.tsx`) - Weekly nutrition insights and coach notes

### Product Flow
- **Product Detail** (`product/[id].tsx`) - Product score, nutrition, swaps
- **Product Compare** (`product/[id]/compare.tsx`) - Side-by-side comparison
- **Scanner Sheet** (`components/scan/ScannerSheet.tsx`) - Bottom sheet barcode scanner

### OCR Flow (Placeholder)
- **OCR Capture** (`ocr/capture.tsx`) - Photo capture for OCR
- **OCR Review** (`ocr/review.tsx`) - Text review before processing

### Legacy Screens (Hidden)
Templates from fitness app hidden behind feature flags:
- Fitness tracking screens (`SHOW_FITNESS = false`)
- Device connection screens (`SHOW_DEVICES = false`)

## Feature Flags & Residue

```typescript
// constants/flags.ts
export const SHOW_FITNESS = false;
export const SHOW_DEVICES = false;
```

**Hidden Legacy Screens**:
- Workout tracking, meal logging, water intake
- Device pairing, health integrations
- Profile management (partially retained)

## Mock Data & Adapters

### Data Architecture
- **Source Control**: `DATA_SOURCE` flag switches between 'mocks' and live API
- **Adapter Layer**: `lib/api.ts` provides consistent interface
- **Mock Implementation**: `lib/mocks.ts` provides deterministic test data

### Mock Product IDs
- `'123'` - Kids Yogurt Drink (Good - 73)
- `'yog-plain'` - Plain Yogurt Cup (Great - 86)  
- `'yog-greek'` - Greek Yogurt (Great - 90)
- `'cereal-1'` - Honey Oat Crunch (Limit - 58)
- `'snack-1'` - Fruit Gummies (Avoid - 22)

### Key Types & Functions

**Exported Types**:
```typescript
Product, ScoreBreakdown, ScoreSummary, Swap, WeeklyInsights, 
ScanHistoryItem, TopPickCategory, AgeBand
```

**API Functions**:
```typescript
getProductById(), getProductByBarcode(), getScore(), getSwaps(),
getRecentScans(), getScanHistory(), getTopByCategory(), getWeeklyInsights()
```

### Score Thresholds
- **Great**: 80-100 (Green #10B981)
- **Good**: 60-79 (Blue #0EA5E9)  
- **Limit**: 40-59 (Amber #F59E0B)
- **Avoid**: 0-39 (Red #EF4444)

## UI Components in Use

### New Food-Specific Components
- **`ScoreChip`** - Color-coded score display with bands
- **`BadgeRow`** - Nutrition benefits badges (🦴 Strong Bones, 🧠 Brain Booster)
- **`RiskRow`** - Additive risk display with penalty scores
- **`SwapCard`** - Alternative product recommendations
- **`ScannerSheet`** - Bottom sheet barcode scanner modal

### Reused Primitives
- **`Card`** - Product cards, content containers
- **`Section`** - Screen section headers
- **`ThemedText`** - Typography with theme support
- **`Header`** - Screen headers with navigation
- **`Chip`** - Filter chips, categories
- **`Button`** - Primary actions
- **`ThemeFlatList`** - Optimized lists

### Charts & Data Visualization
- **`SmallChartCard`** - Line charts for trends
- **`SmallCircleCard`** - Progress circles
- **`BarChartCard`** - Category breakdowns

## Styling & Theme

### Tailwind Configuration
- **Framework**: NativeWind 4.1.23 with Tailwind CSS 3.3.2
- **Theme Support**: Light/dark mode via context
- **Global Styles**: Consistent spacing, typography tokens

### Score Color Mapping
```css
Great: bg-emerald-500 (#10B981)
Good: bg-sky-500 (#0EA5E9)
Limit: bg-amber-500 (#F59E0B)
Avoid: bg-rose-500 (#EF4444)
```

## Platform & Permissions

### App Configuration
- **Slug**: caloria
- **Version**: 1.0.0
- **Orientation**: Portrait only
- **New Architecture**: Enabled

### Camera Permissions
- **iOS**: `NSCameraUsageDescription` - "This app uses the camera to scan product barcodes for nutritional analysis."
- **Android**: `android.permission.CAMERA`
- **Plugin**: `expo-barcode-scanner` configured

### Platform Features
- **iOS**: Tablet support enabled
- **Android**: Software keyboard pan mode, adaptive icon

## Open TODOs / Gaps

### High Priority
- [ ] **Live API Integration** - Replace mock data with real backend
- [ ] **OCR Implementation** - Wire photo capture to text extraction
- [ ] **Product Database** - Real product lookup by barcode
- [ ] **User Authentication** - Login/signup flow
- [ ] **Error Boundaries** - Improve error handling coverage

### Medium Priority  
- [ ] **Performance** - Address unmaintained chart library
- [ ] **Testing** - Unit tests for scoring logic
- [ ] **Accessibility** - Screen reader support
- [ ] **Offline Support** - Cache recently scanned products

### Technical Debt
- [ ] **Dependency Cleanup** - Remove/replace unmaintained packages
- [ ] **Legacy Screen Removal** - Clean up unused fitness templates
- [ ] **Type Safety** - Improve API response typing

## Suggested Next Sprints

### Sprint 1: API Integration
- Replace mock data with live product database
- Implement barcode lookup service
- Add error handling for network failures
- User authentication flow

### Sprint 2: OCR & Scanning
- Complete OCR text extraction pipeline
- Improve barcode scanner UX
- Add manual product entry fallback
- Scanner result confidence scoring

### Sprint 3: Personalization
- User profile and preferences
- Dietary restriction filtering
- Custom scoring weights by age
- Scan history persistence

### Sprint 4: Polish & Performance
- Replace unmaintained chart library
- Add loading states and animations
- Implement offline caching
- Comprehensive error boundaries

### Sprint 5: Advanced Features
- Product comparison improvements
- Social sharing of scores
- Weekly insights AI coaching
- Push notifications for insights

---

**Executive Summary:**
- ✅ **Core MVP Complete** - All primary tabs functional with mock data
- ✅ **Type Safety Achieved** - Zero TypeScript errors after recent cleanup
- ✅ **Scanner Ready** - Barcode scanning infrastructure in place
- ⚠️ **Dependencies Need Attention** - Some unmaintained packages flagged
- 🚀 **Ready for API Integration** - Clean adapter layer prepared for live data