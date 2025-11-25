# 📸 Product Photography App

A React Native mobile application built with Expo and TypeScript that recreates the Product Photography – Generate screen from Figma design.

## 🚀 Setup Instructions

1. **Install dependencies**
```bash
npm install
```

2. **Start the app**
```bash
npx expo start
```

3. **Run on device**
   - Scan QR code with Expo Go app
   - Download: [iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 📱 Features

- Header with back button, title, and profile image
- Tab navigation (Home, Videos, Photography, In Action, Commercial)
- Search bar for template keywords
- Prompt input for scene description
- Template suggestions grid (3 columns)
- Monochrome templates grid (3 columns)
- Single template selection with green checkmark
- Smooth scrolling
- Dark theme UI

## 🛠️ Tech Stack

- **Expo** (~54.0.25)
- **React Native** (0.81.5)
- **TypeScript** (~5.9.2)
- **Expo Router** (~6.0.15)
- **@expo/vector-icons** (^15.0.3)

## 📁 Project Structure

```
app/
  ├── _layout.tsx    # Root layout
  └── index.tsx      # Main screen
data/
  └── mockData.ts    # Mock templates
types/
  └── index.ts       # TypeScript types
```

## 📝 Mock Data Structure

```typescript
{
  id: string;
  image: string;
  category: string;
  isSelected: boolean;
}
```

## 🎨 Design

- Figma design implemented with exact dimensions
- Dark theme with precise color palette
- Pixel-perfect spacing and alignment

---

**Assignment**: React Native UI Implementation  
**Framework**: Expo + TypeScript  
**Data**: Mock only (no backend)
