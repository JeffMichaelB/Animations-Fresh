# Project Status — September 1, 2025

## Overview

**App Name**: Caloria  
**Expo SDK**: 53.0.13  
**React Native**: 0.79.4  
**React**: 19.0.0  

**Purpose**: Health Food / KidSmart scoring mock MVP based on Caloria template. This is a food scanning and nutrition analysis app that provides health scores for products, particularly focused on children's nutrition and food safety.

**Current Branch**: `main`  
**Latest Tag**: `v1.0-MVP-mocks`  

**Last 5 Commits**:
```
b2cd341 | chore: add temporary files to gitignore | DrSir007 | 2025-09-01
127e67b | fix(product): resolve TypeScript syntax error in panel type definitions | DrSir007 | 2025-09-01
a98ca91 | feat(product): add proper navigation and theme-aware colors | DrSir007 | 2025-09-01
2689635 | feat(product): add mocks, ScoreChip, and Product Detail skeleton | DrSir007 | 2025-09-01
931481c | fix(icons): correct HeaderIcon prop from name to icon | DrSir007 | 2025-09-01
```

## Build & Health

**Expo CLI Version**: 0.24.15

**Expo Doctor Summary**: 4/17 checks failed
- ❌ Asset validation: Icon images should be square (1025x1024 instead of square)
- ❌ Package compatibility: `@expo/config-plugins@10.0.3` (expected ~10.1.1)
- ❌ React Native Directory validation: Several unmaintained/untested packages
- ❌ SDK version compatibility: Multiple packages need updates (expo, react-native, etc.)

**TypeScript Check**: **FAIL** - 5 errors in 4 files
- `app/product/[id].tsx`: Parameter 'it' implicitly has 'any' type
- `components/Calendar.tsx`: Missing 'react-native-calendars' module
- `components/ConfirmationModal.tsx`: 'isDark' property missing from ThemeContextType
- `components/ThemeTabs.tsx`: 'tab.props' type issues (2 errors)

**ESLint**: **FAIL** - 6440 problems (15 errors, 6425 warnings)
- Major issues: React Hooks rules violations in `utils/useShadow.ts`
- Majority are formatting issues (prettier/prettier warnings)
- 5 errors and 6248 warnings potentially fixable with `--fix`

**Unmet Peer Dependencies**: None detected, but several packages flagged for updates.

## Dependencies

| Package | Current Version | Expected/Latest | Status |
|---------|----------------|----------------|---------|
| expo | 53.0.13 | 53.0.22 | ⚠️ Outdated |
| expo-router | 5.1.1 | 5.1.5 | ⚠️ Outdated |
| react | 19.0.0 | 19.0.0 | ✅ Current |
| react-native | 0.79.4 | 0.79.5 | ⚠️ Outdated |
| nativewind | 4.1.23 | 4.1.23 | ✅ Current |
| tailwindcss | 3.3.2 | 3.3.2 | ✅ Current |
| @shopify/flash-list | 1.7.6 | 1.7.6 | ✅ Current |
| react-native-svg | 15.11.2 | 15.11.2 | ✅ Current |
| victory-native | 37.3.6 | 37.3.6 | ✅ Current |

**Notable Unused/Duplicate Dependencies**:
- `react-native-chart-kit`: Unmaintained and untested on New Architecture
- `react-native-navigation-bar-color`: Unmaintained
- `@react-native-community/viewpager`: No metadata available

## Navigation Map (Expo Router)

**App Structure** (depth 4):
```
app/
├── _layout.tsx                    # Root Stack
├── (drawer)/
│   ├── _layout.tsx               # Drawer Layout
│   └── (tabs)/
│       ├── _layout.tsx           # Tab Navigator
│       ├── index.tsx             # Scan Tab
│       ├── history.tsx           # History Tab
│       ├── top-picks.tsx         # Top Picks Tab
│       └── insights.tsx          # Insights Tab
├── product/
│   └── [id].tsx                  # Product Detail (Dynamic)
├── ocr/
│   ├── capture.tsx               # OCR Capture Screen
│   └── review.tsx                # OCR Review Screen
├── screens/                      # Legacy/Template Screens
└── contexts/                     # Theme & Context Providers
```

**Navigation Hierarchy**:
- **Root**: `app/_layout.tsx` (Stack Navigator)
- **Drawer**: `app/(drawer)/_layout.tsx` (Slide Drawer)
- **Tabs**: `app/(drawer)/(tabs)/_layout.tsx` with tabs:
  - Scan (index)
  - History
  - Top Picks
  - Insights

**Dynamic Routes**:
- `/product/[id]` - Product detail pages
- **Modals**: None currently configured

**Mermaid Navigation Diagram**:

```mermaid
graph TD
    RootStack[Root Stack] --> Drawer[Drawer Layout]
    Drawer --> Tabs[Tab Navigator]
    Tabs --> Scan[Scan Hub]
    Tabs --> History[History]
    Tabs --> TopPicks[Top Picks]
    Tabs --> Insights[Insights]
    Scan --> ProductDetail["/product/[id]"]
    Scan --> OCRCapture["/ocr/capture"]
    OCRCapture --> OCRReview["/ocr/review"]
    ProductDetail --> Compare["/product/[id]/compare (planned)"]
```

## Screens Implemented (by tab/route)

### Active Tabs (4/4 implemented)
- **Scan** (`index.tsx`): Main scanning hub - **Mock data**
- **History** (`history.tsx`): Scan history viewer - **Mock data**
- **Top Picks** (`top-picks.tsx`): Recommended products by category - **Mock data**
- **Insights** (`insights.tsx`): Weekly nutrition insights - **Mock data**

### Additional Screens
- **Product Detail** (`product/[id].tsx`): Individual product analysis - **Mock data**, uses ScoreChip component
- **OCR Capture** (`ocr/capture.tsx`): Camera-based ingredient capture - **Skeleton/TODO**
- **OCR Review** (`ocr/review.tsx`): Review captured text - **Skeleton/TODO**
- **Compare Screen** (`product/[id]/compare.tsx`): **Missing/Planned**

### Legacy Template Screens (Hidden)
- Fitness tracking screens (workout-tracker, add-workout, workout-detail)
- Body metrics screens (add-weight, add-water, add-meal)
- Authentication screens (login, subscription)

## Feature Flags & Template Residue

**Feature Flags** (`constants/flags.ts`):
```typescript
export const SHOW_FITNESS = false;
export const SHOW_DEVICES = false;
```

**Template Residue**: Multiple fitness and device-related screens exist in `app/screens/` but are hidden by feature flags. These appear to be remnants from the original Caloria template.

## Mock Data & Adapters

**Mock Implementation** (`lib/mocks.ts`):

**Exported Types**:
- `Product`: Full product with nutrition, additives, NOVA classification
- `ScoreSummary`: Final score with breakdown and badges
- `Swap`: Alternative product suggestions
- `WeeklyInsights`: Analytics and coaching data

**Public Functions**:
- `getProductById(id)`: Fetch product by ID
- `getProductByBarcode(barcode)`: Fetch by GTIN barcode
- `getScore(productId, ageBand?, goals?)`: Get health score
- `getSwaps(productId)`: Get product alternatives
- `getRecentScans()`: Recent scan history
- `getScanHistory()`: Full scan history with timestamps
- `getTopByCategory(category)`: Top products by category
- `getWeeklyInsights()`: Weekly analytics

**Mock Products Available**: 5 total
- `123`: Kids Yogurt Drink (score: 73)
- `cereal-1`: Honey Oat Crunch (score: 58)
- `snack-1`: Fruit Gummies (score: 22)
- `yog-plain`: Plain Yogurt Cup (score: 86)
- `yog-greek`: Greek Yogurt (score: 90)

**ScoreChip Component** (`components/score/ScoreChip.tsx`):
- **Score Bands**: Great (80+), Good (60-79), Limit (40-59), Avoid (<40)
- **Color Mapping**: 
  - Great: `#10B981` (emerald-500)
  - Good: `#0EA5E9` (sky-500)
  - Limit: `#F59E0B` (amber-500)
  - Avoid: `#EF4444` (rose-500)

## UI Component Inventory (in use)

**Core Reusable Components**:
- `ThemedText`: Primary text component with theme support
- `Card`: Product and content cards
- `Section`: Content sections with titles
- `Icon`: Lucide React Native icons
- `TabButton`: Custom tab navigation buttons
- `ActionTab`: Center action button in tab bar

**New Score Components**:
- `ScoreChip` (`components/score/ScoreChip.tsx`): Health score display with color-coded bands
- `BadgeRow` (`components/product/BadgeRow.tsx`): Nutritional benefit displays
- `RiskRow` (`components/product/RiskRow.tsx`): Additive risk warnings
- `SwapCard` (`components/product/SwapCard.tsx`): Alternative product suggestions

**Layout Components**:
- `Section`, `Stack`, `Spacer`: Layout primitives
- Custom drawer content component

## Styling & Theme

**Tailwind Configuration**: ✅ Properly configured
- **Content Globs**: Includes `app/**/*.{js,ts,tsx}`, `components/**/*.{js,ts,tsx}`
- **Global CSS**: Standard Tailwind directives (`@tailwind base; @tailwind components; @tailwind utilities;`)

**Theme Tokens**:
- CSS custom properties for colors: `--color-primary`, `--color-background`, etc.
- Custom spacing: `p-global` (24px)
- Custom fonts: Outfit (400Regular, 700Bold)

**Score Theme Integration**:
- ScoreChip uses hardcoded colors for consistency across themes
- Color bands designed for both light/dark mode compatibility

## Platform & Permissions

**App Configuration** (`app.json`):
- **Name**: Caloria
- **Slug**: caloria
- **Version**: 1.0.0
- **Orientation**: Portrait only
- **New Architecture**: Enabled
- **Platform Support**: iOS (with tablet support), Android

**Runtime Permissions**:
- **Camera**: Not yet configured (needed for barcode scanning)
- **Photo Library**: Available via `expo-image-picker` (already installed)
- **Location**: Available via `expo-location` (installed but not used)

**Current Permission Status**: App has image picker capability but no active camera/barcode scanning implementation.

## Open TODOs / Gaps (from code comments & obvious next steps)

**From Code Comments (4 TODO markers found)**:
- OCR capture implementation
- OCR review functionality
- Product comparison screen
- General UI/UX improvements

**Critical Missing Features**:
1. **Barcode Scanner Integration**: No barcode scanning capability (Expo Barcode Scanner or Vision Camera needed)
2. **Real API Integration**: Replace `lib/mocks.ts` with actual API calls in `lib/api.ts`
3. **Compare Screen**: Missing `app/product/[id]/compare.tsx`
4. **Camera Permissions**: Need to configure camera permissions for scanning
5. **Error Handling**: Limited error boundaries and fallback UI

**Technical Debt**:
1. **TypeScript Errors**: 5 compilation errors need resolution
2. **Linting Issues**: 6440 linting problems (mostly formatting)
3. **Package Updates**: Multiple Expo packages are outdated
4. **Asset Issues**: App icons need to be square format
5. **Hook Violations**: `useShadow.ts` has React Hook rule violations

## Suggested Next Sprints

1. **🔧 Technical Foundation**
   - Fix TypeScript compilation errors (5 errors in 4 files)
   - Run `npx expo install --check` to update outdated dependencies
   - Fix app icon assets to be properly square format

2. **📱 Core Scanning Features**
   - Integrate `expo-barcode-scanner` or `expo-camera` for product scanning
   - Wire barcode scanning to product lookup in Scan Hub
   - Add camera permissions to app configuration

3. **🔄 API Integration**
   - Replace mock data with real API endpoints in `lib/api.ts`
   - Implement error handling and loading states
   - Add feature flag for mock vs. real data

4. **📊 Product Comparison**
   - Implement missing `app/product/[id]/compare.tsx` screen
   - Add side-by-side product comparison UI
   - Enable navigation from product details to comparison

5. **🎨 Polish & Accessibility**
   - Run ESLint with `--fix` to resolve formatting issues
   - Add accessibility labels and screen reader support
   - QA pass on dark/light theme consistency
