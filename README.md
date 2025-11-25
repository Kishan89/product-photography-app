# 📸 Product Photography App

A React Native mobile application built with Expo and TypeScript that recreates the Product Photography – Generate screen from Figma design.

## 🔗 Links

**GitHub Repository:**
```
https://github.com/Kishan89/product-photography-app
```

## 🔗 Live Demo

<p align="center">
  <img src="assets/images/demo.png" alt="App Demo" width="300"/>
</p>

**Expo Preview Link (Instant Testing):**
```
https://expo.dev/preview/update?message=updated+code+and+removed+unnecessary+files&updateRuntimeVersion=1.0.0&createdAt=2025-11-25T16%3A30%3A44.760Z&slug=exp&projectId=6a84b269-e83d-41ed-aaeb-05822a774cbb&group=fe1a17ef-018b-4eb1-ad74-b4f7c24bf3d3
```

### How to Test:
1. Install **Expo Go** app on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Open the Expo Preview link above on your phone

3. It will automatically open in Expo Go app

4. Test all features:
   - ✅ Scroll through the screen
   - ✅ Tap on any template to select it (green checkmark appears)
   - ✅ Type in search bar
   - ✅ Type in description box
   - ✅ Switch between template grids

## 🚀 Local Setup

1. **Clone the repository**
```bash
git clone https://github.com/Kishan89/product-photography-app.git
cd product-photography-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npx expo start
```

4. **Run on your device**
   - Scan the QR code with Expo Go app
   - Or press `a` for Android emulator
   - Or press `i` for iOS simulator

## 🛠️ Tech Stack

- **Expo** (~54.0.25) - React Native framework
- **React Native** (0.81.5) - Mobile UI framework
- **TypeScript** (~5.9.2) - Type safety
- **Expo Router** (~6.0.15) - File-based routing
- **@expo/vector-icons** (^15.0.3) - Ionicons for UI icons
- **React Hooks** - useState for state management
- **FlatList** - Optimized grid rendering

## 📁 Project Structure

```
product-photography-app/
├── app/
│   ├── _layout.tsx          # Root layout configuration
│   └── index.tsx            # Main Photography screen
├── assets/
│   └── images/
│       └── profile.jpeg     # Profile image
├── data/
│   └── mockData.ts          # Mock template data
├── types/
│   └── index.ts             # TypeScript interfaces
├── package.json             # Dependencies
└── README.md                # Documentation
```

## 📝 Code Highlights

### Mock Data Structure
```typescript
interface Template {
  id: string;
  image: string;
  category: string;
  isSelected: boolean;
}
```

### Key Components
- **PhotographyScreen** - Main functional component
- **renderTemplate** - Template item renderer with selection logic
- **handleTemplateSelect** - Single selection state management
- **FlatList** - 3-column grid with `numColumns={3}`

### State Management
```typescript
const [searchText, setSearchText] = useState('');
const [promptText, setPromptText] = useState('');
const [templates, setTemplates] = useState(templateSuggestions);
const [monoTemplates, setMonoTemplates] = useState(monochromeTemplates);
```

### Dimensions
- Status Bar: 412×42px
- Header Area: 379×40px
- Tabs Container: 416×49px
- Search Bar: 42px height
- Prompt Box: 94px height
- Template Grid: 3 columns, 8px gap

## ✅ Assignment Requirements Met

- ✅ Expo project setup
- ✅ React Native functional components
- ✅ Mock data only (no backend)
- ✅ FlatList for both template grids
- ✅ Dark theme implementation
- ✅ Header section
- ✅ Search bar
- ✅ Prompt input box
- ✅ Template suggestions grid (3 columns)
- ✅ Monochrome section grid (3 columns)
- ✅ Single template selection
- ✅ Green tick icon on selection
- ✅ Scrollable screen
- ✅ Prompt input state updates

## 📦 Dependencies

```json
{
  "expo": "~54.0.25",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo-router": "~6.0.15",
  "@expo/vector-icons": "^15.0.3",
  "typescript": "~5.9.2"
}
```
---

**Assignment**: React Native UI Implementation  
**Framework**: Expo + TypeScript  
**Data**: Mock only (no backend)  
**Design**: Figma pixel-perfect implementation
