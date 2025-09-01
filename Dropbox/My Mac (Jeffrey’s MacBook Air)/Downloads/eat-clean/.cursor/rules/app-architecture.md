# Caloria - Fitness & Health Tracking App

## 📱 App Overview

Caloria is a comprehensive fitness and health tracking application built with React Native, Expo, and TypeScript. The app provides users with tools to track workouts, nutrition, weight progress, and overall wellness through an intuitive tab-based navigation system.

---

## 🏗️ App Architecture

### Root Layout Structure
```
app/
├── _layout.tsx (Root Stack Navigator)
├── (drawer)/
│   ├── _layout.tsx (Drawer Navigator)
│   └── (tabs)/
│       ├── _layout.tsx (Tab Navigator)
│       ├── index.tsx (Home Tab)
│       ├── workouts.tsx (History Tab)
│       ├── meals.tsx (Top Tab)
│       └── progress.tsx (Trends Tab)
└── screens/
    ├── Authentication & Onboarding (6 screens)
    ├── Data Entry (6 screens)
    ├── Active Tracking (1 screen)
    ├── User Management (4 screens)
    ├── Settings & Support (3 screens)
    └── Permissions (1 screen)
```

---

## 🧭 Navigation & Routing

### Root Navigation (`app/_layout.tsx`)
- **Type**: Stack Navigator
- **Configuration**: 
  - `headerShown: false`
  - Background color from theme
  - Gesture handler root wrapper
  - Theme provider wrapper

### Drawer Navigation (`app/(drawer)/_layout.tsx`)
- **Type**: Drawer Navigator
- **Configuration**:
  - `drawerType: 'slide'`
  - `drawerPosition: 'left'`
  - `drawerStyle`: 85% width, themed background
  - `overlayColor: 'rgba(0,0,0, 0.4)'`
  - `swipeEdgeWidth: 10`
- **Custom Drawer Content**: `CustomDrawerContent` component
- **Screens**: 
  - `(tabs)` - Main tab navigation

### Tab Navigation (`app/(drawer)/(tabs)/_layout.tsx`)
- **Type**: Tab Navigator
- **Configuration**:
  - Custom tab list styling
  - Safe area insets integration
  - Action tab in center
- **Tabs**:
  1. **Home** (`index.tsx`) - Icon: `Home`
  2. **History** (`workouts.tsx`) - Icon: `History`
  3. **Action Tab** - Center floating action button
  4. **Top** (`meals.tsx`) - Icon: `List`
  5. **Trends** (`progress.tsx`) - Icon: `TrendingUp`

---

## 📄 Complete Screen Inventory

### 🔐 Authentication & Onboarding Screens (6)

#### 1. Welcome Screen (`app/screens/welcome.tsx`)
- **Purpose**: App introduction and entry point
- **Navigation**: Routes to login, signup, or onboarding
- **Components**: Background image, welcome message, navigation buttons

#### 2. Login Screen (`app/screens/login.tsx`)
- **Purpose**: User authentication
- **Functionality**: 
  - Email/password login
  - Social login options
  - Form validation
  - Loading states
- **Navigation**: Routes to main app after successful login
- **Components**: Input fields, validation, background image

#### 3. Signup Screen (`app/screens/signup.tsx`)
- **Purpose**: New user registration
- **Functionality**:
  - Email/password signup
  - Password strength validation
  - Terms acceptance
  - Real-time validation feedback
- **Navigation**: Routes to onboarding or main app
- **Components**: Input fields, password strength meter, validation

#### 4. Forgot Password Screen (`app/screens/forgot-password.tsx`)
- **Purpose**: Password recovery
- **Functionality**: Email-based password reset
- **Navigation**: Routes back to login
- **Components**: Email input, reset button

#### 5. Onboarding Start Screen (`app/screens/onboarding-start.tsx`)
- **Purpose**: Onboarding entry point
- **Functionality**: Introduction to onboarding process
- **Navigation**: Routes to full onboarding flow
- **Components**: Welcome message, start button

#### 6. Onboarding Screen (`app/screens/onboarding.tsx`)
- **Purpose**: User profile setup
- **Functionality**: Multi-step form with:
  - Gender selection (Male/Female)
  - Birthday input (DatePicker)
  - Height measurement (RulerPicker)
  - Weight input (WheelPicker)
  - Weight trend assessment (up/down/stable/not-sure)
  - Workout frequency preference
- **Navigation**: Routes to main app after completion
- **Components**: MultiStep wizard, form components, progress indicators

### �� Data Entry Screens (6)

#### 7. Add Meal Screen (`app/screens/add-meal.tsx`)
- **Purpose**: Food logging and nutrition tracking
- **Functionality**:
  - Search food database
  - Select/deselect food items
  - Calorie tracking
  - Nutrition information display
- **Navigation**: Updates Top tab meal data, Home tab calories
- **Components**: Search input, meal cards, selection system

#### 8. Add Water Screen (`app/screens/add-water.tsx`)
- **Purpose**: Hydration tracking
- **Functionality**:
  - Animated water level selector
  - Preset amounts (200ml, 300ml, 500ml)
  - Visual water bottle representation
- **Navigation**: Updates Home tab water intake progress
- **Components**: Animated water bar, glass cards, increment/decrement controls

#### 9. Add Weight Screen (`app/screens/add-weight.tsx`)
- **Purpose**: Weight measurement logging
- **Functionality**:
  - KG/LB toggle
  - Precise weight input
  - Unit conversion
  - Range validation
- **Navigation**: Updates Trends tab weight charts, Home tab weight trend
- **Components**: Unit toggle, weight selector, increment/decrement controls

#### 10. Add Workout Screen (`app/screens/add-workout.tsx`)
- **Purpose**: Workout routine selection
- **Functionality**:
  - Categorized workouts (Strength, Cardio, Yoga, Pilates, Functional)
  - Filtering system
  - Workout details (duration, exercises)
  - Quick start functionality
- **Navigation**: Routes to workout tracker, updates History tab
- **Components**: Category chips, workout cards, search input

#### 11. Weight Entry Screen (`app/screens/weight-entry.tsx`)
- **Purpose**: Weight logging with photo documentation
- **Functionality**:
  - Photo capture/gallery selection
  - Weight input with +/- controls
  - Visual progress tracking
  - Image picker integration
- **Navigation**: Updates Trends tab, stores historical data
- **Components**: Image picker, weight selector, photo display

#### 12. Workout Detail Screen (`app/screens/workout-detail.tsx`)
- **Purpose**: Detailed workout session review
- **Functionality**:
  - Workout summary display
  - Exercise breakdown table
  - Performance metrics (HR, calories, time)
  - Share functionality
- **Navigation**: Displays data from workout tracker, History tab
- **Components**: Workout table, performance metrics, share button

### ��‍♂️ Active Tracking Screens (1)

#### 13. Workout Tracker Screen (`app/screens/workout-tracker.tsx`)
- **Purpose**: Real-time workout session tracking
- **Functionality**:
  - State management (Ready → Working → Resting)
  - Timer system (set time, rest time, total time)
  - Set counting and rep tracking
  - Visual feedback and progress indicators
  - Photo capture during workout
- **Navigation**: Receives workout data, saves to History tab, updates exercise calories
- **Components**: Timer display, state buttons, progress indicators, photo capture

### 👤 User Management Screens (4)

#### 14. Profile Screen (`app/screens/profile.tsx`)
- **Purpose**: User account and settings hub
- **Functionality**:
  - User info display (name, email, weight, calories)
  - Settings navigation
  - Premium upgrade promotion
  - Theme toggle
- **Navigation**: Central hub for all user settings and preferences
- **Components**: User info card, settings list, premium upgrade card

#### 15. Edit Profile Screen (`app/screens/edit-profile.tsx`)
- **Purpose**: Profile information editing
- **Functionality**: Update personal information, preferences, goals
- **Navigation**: Updates Profile screen and app-wide user data
- **Components**: Form inputs, save functionality

#### 16. Notifications Screen (`app/screens/notifications.tsx`)
- **Purpose**: App-wide notification center
- **Functionality**:
  - Notification types (workout, achievement, reminder, social, health)
  - Filtering system
  - Read/unread states
  - Social features
  - Loading states with skeleton
- **Navigation**: Receives notifications from all app activities
- **Components**: Notification list, filter chips, skeleton loader

#### 17. Subscription Screen (`app/screens/subscription.tsx`)
- **Purpose**: Premium subscription management
- **Functionality**:
  - Plan selection (Weekly, Monthly, Yearly)
  - Pricing display with discounts
  - Payment processing
  - Trial management
  - Action sheet confirmation
- **Navigation**: Manages premium features access
- **Components**: Subscription cards, action sheet, payment flow

### ⚙️ Settings & Support Screens (3)

#### 18. Devices Screen (`app/screens/devices.tsx`)
- **Purpose**: Fitness device connectivity
- **Functionality**:
  - Device pairing (Garmin, Apple Watch, Pixel Watch, Fitbit)
  - Connection status management
  - Data synchronization
  - Device management
- **Navigation**: Integrates with external fitness data
- **Components**: Device cards, connection buttons, device images

#### 19. Help Screen (`app/screens/help.tsx`)
- **Purpose**: User support and assistance
- **Functionality**:
  - FAQ system with expandable answers
  - Contact information (email, phone, hours)
  - Support ticket creation
  - External link handling
- **Navigation**: Provides app-wide support access
- **Components**: FAQ expandable sections, contact cards, external links

#### 20. Location Permission Screen (`app/screens/location-permission.tsx`)
- **Purpose**: Location access management
- **Functionality**: Permission requests, location-based features
- **Navigation**: Enables location-dependent features
- **Components**: Permission request UI

### �� Permission Screens (1)

#### 21. Notification Permission Screen (`app/screens/notification-permission.tsx`)
- **Purpose**: Push notification setup
- **Functionality**: Permission requests, notification preferences
- **Navigation**: Enables app notifications and reminders
- **Components**: Permission request UI

---

## �� Complete Component System

### Navigation Components

#### Header Component (`components/Header.tsx`)
- **Props**:
  - `title?: string`
  - `showBackButton?: boolean`
  - `rightComponents?: React.ReactNode[]`
  - `leftComponent?: React.ReactNode`
  - `middleComponent?: React.ReactNode`
  - `className?: string`
  - `variant?: 'default' | 'transparent' | 'blurred'`
  - `collapsible?: boolean`
  - `visible?: boolean`
- **Features**:
  - Back navigation
  - Custom left/right components
  - Collapsible animation
  - Blur effects
  - Safe area handling
  - Theme integration

#### TabButton Component (`components/TabButton.tsx`)
- **Props**:
  - `icon: IconName`
  - `label: string`
  - `labelAnimated?: boolean`
  - `active?: boolean`
- **Features**:
  - Animated label transitions
  - Icon integration
  - Active state styling
  - Touch feedback

#### Avatar Component (`components/Avatar.tsx`)
- **Props**:
  - `src: any`
  - `size: 'sm' | 'md' | 'lg' | 'xl'`
  - `link?: string`
- **Features**:
  - Image display
  - Navigation integration
  - Size variants
  - Fallback handling

### Data Visualization Components

#### SmallChartCard Component (`components/SmallChartCard.tsx`)
- **Props**:
  - `title: string`
  - `value: string`
  - `unit: string`
  - `subtitle: string`
  - `data: number[]`
  - `lineColor: string`
- **Features**:
  - Mini line chart
  - Value display
  - Color customization
  - Responsive design

#### SmallCircleCard Component (`components/SmallCircleCard.tsx`)
- **Props**:
  - `title: string`
  - `subtitle: string`
  - `percentage: number`
  - `value: string`
- **Features**:
  - Circular progress indicator
  - Percentage calculation
  - Animated progress
  - Value display

#### SmallProgressBarCard Component (`components/SmallProgressBarCard.tsx`)
- **Props**:
  - `title: string`
  - `subtitle: string`
  - `data: Array<{percentage: number}>`
  - `barColor: string`
  - `value: string`
  - `unit: string`
- **Features**:
  - Multiple progress bars
  - Color customization
  - Value display
  - Responsive layout

#### WorkoutBarChart Component (`components/WorkoutBarChart.tsx`)
- **Props**:
  - `className?: string`
- **Features**:
  - Weekly workout frequency visualization
  - Bar chart display
  - Theme integration
  - Responsive design

#### ProgressBar Component (`components/ProgressBar.tsx`)
- **Props**:
  - `percentage: number`
  - `height?: number`
  - `className?: string`
- **Features**:
  - Linear progress indicator
  - Height customization
  - Animated progress
  - Theme integration

### UI Components

#### ThemedText Component (`components/ThemedText.tsx`)
- **Props**: Standard Text props + theme integration
- **Features**:
  - Automatic theme color application
  - Font family integration
  - Consistent styling

#### ThemedScroller Component (`components/ThemeScroller.tsx`)
- **Props**: Standard ScrollView props + theme integration
- **Features**:
  - Theme-aware background
  - Safe area handling
  - Consistent scrolling behavior

#### Card Component (`components/Card.tsx`)
- **Props**:
  - `title?: string`
  - `subtitle?: string`
  - `image?: any`
  - `onPress?: () => void`
  - `variant?: 'default' | 'featured'`
- **Features**:
  - Multiple variants
  - Image support
  - Touch feedback
  - Shadow effects

#### CardScroller Component (`components/CardScroller.tsx`)
- **Props**:
  - `children: React.ReactNode`
  - `space?: number`
  - `className?: string`
- **Features**:
  - Horizontal scrolling
  - Spacing control
  - Responsive layout

#### Button Component (`components/Button.tsx`)
- **Props**:
  - `title: string`
  - `onPress?: () => void`
  - `variant?: 'default' | 'outline' | 'ghost'`
  - `size?: 'small' | 'medium' | 'large'`
  - `rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full'`
  - `className?: string`
  - `textClassName?: string`
- **Features**:
  - Multiple variants
  - Size options
  - Border radius control
  - Loading states
  - Disabled states

#### Icon Component (`components/Icon.tsx`)
- **Props**:
  - `name: IconName`
  - `size?: number`
  - `color?: string`
  - `className?: string`
  - `onPress?: () => void`
- **Features**:
  - Icon library integration
  - Size control
  - Color customization
  - Touch handling
  - Theme integration

#### Chip Component (`components/Chip.tsx`)
- **Props**:
  - `label: string`
  - `size?: 'sm' | 'md' | 'lg'`
  - `variant?: 'default' | 'outline' | 'ghost'`
  - `onPress?: () => void`
  - `selected?: boolean`
- **Features**:
  - Multiple variants
  - Size options
  - Selection states
  - Touch feedback

### Layout Components

#### Section Component (`components/layout/Section.tsx`)
- **Props**:
  - `title?: string`
  - `subtitle?: string`
  - `titleSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'`
  - `className?: string`
  - `children: React.ReactNode`
- **Features**:
  - Title hierarchy
  - Subtitle support
  - Responsive sizing
  - Consistent spacing

#### List Component (`components/layout/List.tsx`)
- **Props**:
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Vertical layout
  - Consistent spacing
  - Theme integration

#### ListItem Component (`components/layout/ListItem.tsx`)
- **Props**:
  - `title: string`
  - `subtitle?: string`
  - `leftIcon?: IconName`
  - `rightIcon?: IconName`
  - `onPress?: () => void`
  - `hasBorder?: boolean`
- **Features**:
  - Icon support
  - Touch feedback
  - Border control
  - Consistent styling

#### Divider Component (`components/layout/Divider.tsx`)
- **Props**:
  - `className?: string`
  - `orientation?: 'horizontal' | 'vertical'`
- **Features**:
  - Orientation control
  - Theme integration
  - Consistent styling

#### Grid Component (`components/layout/Grid.tsx`)
- **Props**:
  - `columns: number`
  - `children: React.ReactNode`
  - `gap?: number`
  - `className?: string`
- **Features**:
  - Flexible grid layout
  - Column control
  - Gap spacing
  - Responsive design

#### Stack Component (`components/layout/Stack.tsx`)
- **Props**:
  - `direction?: 'horizontal' | 'vertical'`
  - `spacing?: number`
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Direction control
  - Spacing management
  - Flexible layout

#### Spacer Component (`components/layout/Spacer.tsx`)
- **Props**:
  - `size?: number`
  - `className?: string`
- **Features**:
  - Consistent spacing
  - Size control
  - Theme integration

### Form Components

#### Input Component (`components/forms/Input.tsx`)
- **Props**:
  - `label?: string`
  - `placeholder?: string`
  - `value?: string`
  - `onChangeText?: (text: string) => void`
  - `error?: string`
  - `secureTextEntry?: boolean`
  - `keyboardType?: KeyboardTypeOptions`
- **Features**:
  - Label support
  - Error handling
  - Secure text entry
  - Keyboard type control
  - Theme integration

#### TextInput Component (`components/forms/TextInput.tsx`)
- **Props**: Standard TextInput props + theme integration
- **Features**:
  - Theme-aware styling
  - Consistent appearance
  - Placeholder handling

#### Select Component (`components/forms/Select.tsx`)
- **Props**:
  - `label?: string`
  - `options: Array<{label: string, value: any}>`
  - `value?: any`
  - `onChange?: (value: any) => void`
  - `placeholder?: string`
- **Features**:
  - Dropdown selection
  - Label support
  - Placeholder handling
  - Theme integration

#### DatePicker Component (`components/forms/DatePicker.tsx`)
- **Props**:
  - `label?: string`
  - `value?: Date`
  - `onChange?: (date: Date) => void`
  - `minimumDate?: Date`
  - `maximumDate?: Date`
- **Features**:
  - Date selection
  - Range validation
  - Label support
  - Theme integration

#### TimePicker Component (`components/forms/TimePicker.tsx`)
- **Props**:
  - `label?: string`
  - `value?: Date`
  - `onChange?: (date: Date) => void`
- **Features**:
  - Time selection
  - Label support
  - Theme integration

#### Selectable Component (`components/forms/Selectable.tsx`)
- **Props**:
  - `title: string`
  - `icon?: IconName`
  - `selected?: boolean`
  - `onPress?: () => void`
- **Features**:
  - Selection state
  - Icon support
  - Touch feedback
  - Theme integration

#### Checkbox Component (`components/forms/Checkbox.tsx`)
- **Props**:
  - `checked?: boolean`
  - `onChange?: (checked: boolean) => void`
  - `label?: string`
- **Features**:
  - Checked state
  - Label support
  - Touch feedback
  - Theme integration

#### Switch Component (`components/forms/Switch.tsx`)
- **Props**:
  - `value?: boolean`
  - `onChange?: (value: boolean) => void`
  - `disabled?: boolean`
- **Features**:
  - Toggle state
  - Disabled state
  - Theme integration
  - Smooth animations

#### Slider Component (`components/forms/Slider.tsx`)
- **Props**:
  - `value?: number`
  - `onChange?: (value: number) => void`
  - `minimumValue?: number`
  - `maximumValue?: number`
  - `step?: number`
- **Features**:
  - Range selection
  - Step control
  - Theme integration
  - Smooth animations

#### Counter Component (`components/forms/Counter.tsx`)
- **Props**:
  - `value?: number`
  - `onChange?: (value: number) => void`
  - `minimumValue?: number`
  - `maximumValue?: number`
  - `step?: number`
- **Features**:
  - Increment/decrement
  - Range validation
  - Step control
  - Theme integration

### Specialized Components

#### ActionSheetThemed Component (`components/ActionSheetThemed.tsx`)
- **Props**: ActionSheet props + theme integration
- **Features**:
  - Bottom sheet modal
  - Theme-aware styling
  - Gesture handling

#### AnimatedView Component (`components/AnimatedView.tsx`)
- **Props**:
  - `animation?: 'fadeIn' | 'slideInBottom' | 'slideInTop' | 'slideInLeft' | 'slideInRight'`
  - `duration?: number`
  - `delay?: number`
  - `children: React.ReactNode`
- **Features**:
  - Multiple animation types
  - Duration control
  - Delay support
  - Smooth transitions

#### SkeletonLoader Component (`components/SkeletonLoader.tsx`)
- **Props**:
  - `type?: 'card' | 'list' | 'text'`
  - `count?: number`
  - `className?: string`
- **Features**:
  - Loading placeholders
  - Multiple types
  - Count control
  - Theme integration

#### ThemeToggle Component (`components/ThemeToggle.tsx`)
- **Props**: None
- **Features**:
  - Dark/light mode switching
  - Theme persistence
  - Smooth transitions
  - Icon integration

#### MultiStep Component (`components/MultiStep.tsx`)
- **Props**:
  - `onComplete?: () => void`
  - `onClose?: () => void`
  - `children: React.ReactNode`
- **Features**:
  - Step navigation
  - Progress tracking
  - Completion handling
  - Close functionality

#### Expandable Component (`components/Expandable.tsx`)
- **Props**:
  - `title: string`
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Collapsible content
  - Smooth animations
  - Touch feedback
  - Theme integration

#### FloatingButton Component (`components/FloatingButton.tsx`)
- **Props**:
  - `icon: IconName`
  - `onPress?: () => void`
  - `className?: string`
- **Features**:
  - Floating action button
  - Icon support
  - Touch feedback
  - Shadow effects

#### CustomDrawerContent Component (`components/CustomDrawerContent.tsx`)
- **Props**: Drawer content props
- **Features**:
  - Custom drawer menu
  - Navigation links
  - User info display
  - Theme integration

#### DrawerButton Component (`components/DrawerButton.tsx`)
- **Props**:
  - `title: string`
  - `icon?: IconName`
  - `onPress?: () => void`
  - `active?: boolean`
- **Features**:
  - Drawer menu items
  - Icon support
  - Active state
  - Touch feedback

#### ActionTab Component (`components/ActionTab.tsx`)
- **Props**: None
- **Features**:
  - Center floating action button
  - Quick actions
  - Navigation hub
  - Theme integration

#### TabScreenWrapper Component (`components/TabScreenWrapper.tsx`)
- **Props**:
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Tab screen container
  - Safe area handling
  - Theme integration
  - Consistent layout

#### ThemeFooter Component (`components/ThemeFooter.tsx`)
- **Props**:
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Bottom footer container
  - Safe area handling
  - Theme integration
  - Consistent spacing

#### ThemeFlatList Component (`components/ThemeFlatList.tsx`)
- **Props**: FlatList props + theme integration
- **Features**:
  - Theme-aware styling
  - Consistent appearance
  - Performance optimization

#### ThemeTabs Component (`components/ThemeTabs.tsx`)
- **Props**: Tabs props + theme integration
- **Features**:
  - Theme-aware tab styling
  - Consistent appearance
  - Navigation integration

#### Container Component (`components/Container.tsx`)
- **Props**:
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Content container
  - Consistent padding
  - Theme integration

#### ScreenContent Component (`components/ScreenContent.tsx`)
- **Props**:
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Screen content wrapper
  - Safe area handling
  - Theme integration

#### SafeWrapper Component (`components/SafeWrapper.tsx`)
- **Props**:
  - `children: React.ReactNode`
  - `className?: string`
- **Features**:
  - Safe area wrapper
  - Consistent spacing
  - Platform handling

#### PageLoader Component (`components/PageLoader.tsx`)
- **Props**: None
- **Features**:
  - Loading screen
  - Theme integration
  - Consistent appearance

#### Placeholder Component (`components/Placeholder.tsx`)
- **Props**:
  - `title?: string`
  - `subtitle?: string`
  - `icon?: IconName`
- **Features**:
  - Empty state display
  - Icon support
  - Theme integration

#### Toast Component (`components/Toast.tsx`)
- **Props**:
  - `message: string`
  - `type?: 'success' | 'error' | 'warning' | 'info'`
  - `duration?: number`
- **Features**:
  - Toast notifications
  - Multiple types
  - Auto-dismiss
  - Theme integration

#### Toggle Component (`components/Toggle.tsx`)
- **Props**:
  - `value?: boolean`
  - `onChange?: (value: boolean) => void`
  - `disabled?: boolean`
- **Features**:
  - Toggle switch
  - Disabled state
  - Theme integration
  - Smooth animations

#### WorkoutStreak Component (`components/WorkoutStreak.tsx`)
- **Props**:
  - `streak: number`
  - `className?: string`
- **Features**:
  - Streak display
  - Visual indicators
  - Theme integration

#### Review Component (`components/Review.tsx`)
- **Props**:
  - `rating: number`
  - `title: string`
  - `comment?: string`
  - `author?: string`
  - `date?: string`
- **Features**:
  - Rating display
  - Comment support
  - Author information
  - Theme integration

#### ShowRating Component (`components/ShowRating.tsx`)
- **Props**:
  - `rating: number`
  - `size?: 'sm' | 'md' | 'lg'`
- **Features**:
  - Star rating display
  - Size variants
  - Theme integration

#### Favorite Component (`components/Favorite.tsx`)
- **Props**:
  - `isFavorite: boolean`
  - `onToggle?: () => void`
  - `size?: number`
- **Features**:
  - Favorite state
  - Toggle functionality
  - Size control
  - Theme integration

#### SliderCard Component (`components/SliderCard.tsx`)
- **Props**:
  - `title: string`
  - `subtitle?: string`
  - `image?: any`
  - `onPress?: () => void`
- **Features**:
  - Slider card layout
  - Image support
  - Touch feedback
  - Theme integration

#### BarChartCard Component (`components/BarChartCard.tsx`)
- **Props**:
  - `title: string`
  - `data: Array<{label: string, value: number}>`
  - `className?: string`
- **Features**:
  - Bar chart display
  - Data visualization
  - Theme integration
  - Responsive design

#### CustomCard Component (`components/CustomCard.tsx`)
- **Props**:
  - `title?: string`
  - `subtitle?: string`
  - `image?: any`
  - `onPress?: () => void`
  - `variant?: 'default' | 'featured'`
- **Features**:
  - Custom card layout
  - Multiple variants
  - Image support
  - Touch feedback

#### ImageCarousel Component (`components/ImageCarousel.tsx`)
- **Props**:
  - `images: string[]`
  - `height?: number`
  - `className?: string`
- **Features**:
  - Image carousel
  - Auto-scroll
  - Pagination indicators
  - Touch gestures

#### ConfirmationModal Component (`components/ConfirmationModal.tsx`)
- **Props**:
  - `title: string`
  - `message: string`
  - `onConfirm?: () => void`
  - `onCancel?: () => void`
  - `confirmText?: string`
  - `cancelText?: string`
- **Features**:
  - Confirmation dialog
  - Customizable buttons
  - Theme integration
  - Modal presentation

#### EditScreenInfo Component (`components/EditScreenInfo.tsx`)
- **Props**:
  - `path: string`
- **Features**:
  - Development info
  - File path display
  - Theme integration

#### ServiceVariantCreator Component (`components/ServiceVariantCreator.tsx`)
- **Props**: Complex service creation props
- **Features**:
  - Service variant creation
  - Form handling
  - Validation
  - Theme integration

#### ChipExamples Component (`components/ChipExamples.tsx`)
- **Props**: None
- **Features**:
  - Chip component examples
  - Variant showcase
  - Theme integration

---

## 🎨 Styling System

### Theme Configuration

#### Tailwind Configuration (`tailwind.config.js`)
```javascript
module.exports = {
  content: [
    "./App.{js,ts,tsx}",
    "./components/**/*.{js,ts,tsx}",
    "./app/**/*.{js,ts,tsx}",
    "./global.css",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        'outfit': ['Outfit_400Regular'],
        'outfit-bold': ['Outfit_700Bold'],
      },
      spacing: {
        global: '24px'
      },
      colors: {
        primary: "var(--color-primary)",
        invert: "var(--color-invert)",
        secondary: "var(--color-secondary)",
        background: "var(--color-background)",
        text: "var(--color-text)",
        highlight: "var(--color-highlight)",
        border: "var(--color-border)",
        darker: "var(--color-darker)",
      },
    },
  },
  plugins: [],
};
```

#### Global CSS (`global.css`)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### Theme Colors (`app/contexts/ThemeColors.tsx`)
```typescript
export const useThemeColors = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return {
    icon: isDark ? 'white' : 'black',
    bg: isDark ? '#141414' : '#F4F4F5',
    invert: isDark ? '#000000' : '#ffffff',
    secondary: isDark ? '#1F1E1F' : '#ffffff',
    state: isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.3)',
    sheet: isDark ? '#262626' : '#ffffff',
    highlight: '#00A6F4',    
    lightDark: isDark ? '#262626' : 'white',
    border: isDark ? '#404040' : '#E2E8F0',
    text: isDark ? 'white' : 'black',
    placeholder: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)',
    switch: isDark ? 'rgba(255,255,255,0.4)' : '#ccc',
    chatBg: isDark ? '#262626' : '#efefef',
    isDark
  };
};
```

### Color Palette

#### Light Theme Colors
- **Primary**: #00A6F4 (Blue)
- **Background**: #F4F4F5 (Light Gray)
- **Secondary**: #ffffff (White)
- **Text**: #000000 (Black)
- **Border**: #E2E8F0 (Light Gray)
- **Highlight**: #00A6F4 (Blue)

#### Dark Theme Colors
- **Primary**: #00A6F4 (Blue)
- **Background**: #141414 (Dark Gray)
- **Secondary**: #1F1E1F (Dark Gray)
- **Text**: #ffffff (White)
- **Border**: #404040 (Medium Gray)
- **Highlight**: #00A6F4 (Blue)

### Typography

#### Font Families
- **Primary**: Outfit_400Regular
- **Bold**: Outfit_700Bold
- **Fallback**: System fonts

#### Font Sizes
- **xs**: 12px
- **sm**: 14px
- **base**: 16px
- **lg**: 18px
- **xl**: 20px
- **2xl**: 24px
- **3xl**: 30px
- **4xl**: 36px
- **5xl**: 48px

### Spacing System

#### Global Spacing
- **global**: 24px (Primary spacing unit)
- **Standard**: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px

#### Component Spacing
- **p-global**: 24px padding
- **px-global**: 24px horizontal padding
- **py-global**: 24px vertical padding
- **mb-global**: 24px bottom margin
- **mt-global**: 24px top margin

### Shadow System

#### Shadow Presets (`utils/useShadow.ts`)
```typescript
export const shadowPresets = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};
```

---

## 🔄 Data Flow & Integration

### Cross-Tab Data Integration

#### 1. Calorie Calculations
- **Source**: Top tab (food) + History tab (exercise)
- **Destination**: Home tab (net calories)
- **Flow**: Food intake - Exercise calories = Net calories

#### 2. Weight Tracking
- **Source**: Trends tab entries
- **Destination**: Home tab weight trend chart
- **Flow**: Weight entries → Historical data → Trend visualization

#### 3. Workout History
- **Source**: Workout tracker
- **Destination**: History tab → Home tab exercise metrics
- **Flow**: Active workout → Completed workout → Historical data

#### 4. User Preferences
- **Source**: Profile settings
- **Destination**: App-wide theme and notification preferences
- **Flow**: Settings changes → Global state updates

#### 5. Notifications
- **Source**: All activities
- **Destination**: Notification center
- **Flow**: App events → Notification generation → Notification center

#### 6. Device Integration
- **Source**: External fitness devices
- **Destination**: All tracking screens
- **Flow**: Device data → App integration → Screen updates

### Real-Time Features

#### 1. Timer-Based Updates
- **Workout Tracker**: Set time, rest time, total time
- **Water Tracking**: Real-time intake updates
- **Calorie Calculations**: Live updates during meal logging

#### 2. Animated Chart Progressions
- **Weight Charts**: Smooth trend line animations
- **Progress Bars**: Animated progress indicators
- **Water Level**: Animated water bottle fill

#### 3. Live Data Updates
- **Calorie Calculations**: Real-time net calorie updates
- **Exercise Metrics**: Live workout statistics
- **Notification Badges**: Real-time notification counts

#### 4. State Management
- **Workout States**: Ready → Working → Resting
- **Form Validation**: Real-time input validation
- **Theme Switching**: Instant theme changes

### Data Persistence

#### 1. User Data
- **Profile Information**: Name, email, preferences
- **Fitness Goals**: Weight, calorie, exercise targets
- **Settings**: Theme, notifications, privacy

#### 2. Fitness Data
- **Weight Entries**: Historical weight with photos
- **Workout History**: Completed workouts with metrics
- **Meal Logging**: Food intake and nutrition data
- **Water Intake**: Daily hydration tracking

#### 3. Progress Tracking
- **Weight Trends**: Historical weight progression
- **Workout Frequency**: Weekly exercise patterns
- **Calorie Balance**: Daily nutrition vs. exercise
- **Achievement Tracking**: Goals and milestones

---

## 🚀 Performance Optimizations

### 1. Component Optimization
- **Memoization**: React.memo for expensive components
- **Lazy Loading**: Screen-based code splitting
- **Image Optimization**: Proper image sizing and caching

### 2. Navigation Optimization
- **Screen Caching**: Tab screen persistence
- **Gesture Handling**: Smooth navigation transitions
- **Memory Management**: Proper screen cleanup

### 3. Data Optimization
- **Efficient Rendering**: FlatList for large datasets
- **State Management**: Optimized re-renders
- **API Integration**: Efficient data fetching

### 4. Animation Performance
- **Native Animations**: React Native Reanimated
- **Smooth Transitions**: Optimized animation timing
- **Reduced Jank**: Proper animation configurations

---

## 🔧 Development Tools & Configuration

### 1. TypeScript Configuration
- **Strict Mode**: Enabled for type safety
- **Path Mapping**: Configured for clean imports
- **Type Definitions**: Comprehensive prop interfaces

### 2. ESLint Configuration
- **Universe Config**: Extended from universe/native
- **Custom Rules**: Project-specific linting rules
- **Code Quality**: Consistent code formatting

### 3. Prettier Configuration
- **Formatting**: Consistent code style
- **Tailwind Plugin**: CSS class sorting
- **Integration**: ESLint + Prettier harmony

### 4. Build Configuration
- **Expo**: Latest SDK with managed workflow
- **Metro**: Optimized bundler configuration
- **Babel**: Custom presets and plugins

---

## �� Platform Support

### iOS Features
- **Safe Area**: Proper safe area handling
- **Gestures**: Native gesture recognition
- **Animations**: iOS-specific animations
- **Permissions**: iOS permission handling

### Android Features
- **Material Design**: Android-specific styling
- **Back Button**: Proper back navigation
- **Permissions**: Android permission handling
- **Performance**: Android-specific optimizations

### Cross-Platform Features
- **Responsive Design**: Adaptive layouts
- **Theme Support**: Consistent theming
- **Navigation**: Unified navigation experience
- **Performance**: Optimized for both platforms

---

## 🎯 Future Enhancements

### 1. Advanced Features
- **Social Features**: Friend connections and challenges
- **AI Integration**: Smart workout and meal recommendations
- **Wearable Integration**: Enhanced device connectivity
- **Analytics**: Advanced progress analytics

### 2. Performance Improvements
- **Offline Support**: Offline data synchronization
- **Caching**: Advanced data caching strategies
- **Optimization**: Further performance optimizations

### 3. User Experience
- **Accessibility**: Enhanced accessibility features
- **Localization**: Multi-language support
- **Customization**: Advanced user customization options

---

This comprehensive documentation covers the entire Caloria app architecture, including all 21 screens, 50+ components, complete navigation structure, styling system, and data flow patterns. The app provides a holistic health tracking experience with intuitive navigation, consistent theming, and robust functionality across all major fitness and nutrition tracking features.
