# Notes App 📝

> **Download the App**: https://expo.dev/artifacts/eas/9yd3L3Vo9eFwbfzeaxwVDY.apk

A sleek, responsive, and Android-optimized Notes application built with React Native and Expo. The app features a stunning solid black dark theme, clean typography, and a fully functional note management system.

## Features

- **Solid Black Theme**: A gorgeous dark mode optimized for OLED screens with subtle white text shadows for a glowing effect.
- **Light Theme**: A crisp, clean white theme for daytime use.
- **Full CRUD Operations**: Create, Read, Update, and Delete your notes seamlessly.
- **Smart Search**: Instantly filter your notes by title.
- **Responsive Layout**: Adapts beautifully to different screen sizes (1 column on phones, 2 columns on tablets).
- **Android Optimized**: Features `android_ripple` effects on all pressable elements and optimized keyboard handling.
- **No Navigation Clutter**: Uses a sleek state-based view switcher between the Listing and Editor screens for an uninterrupted flow.

## Tech Stack & Components Used

This project was built using modern React Native and Expo practices, focusing on core components and clean styling.

### Core Technologies
- **React Native & Expo**: The foundation of the application.
- **TypeScript**: For robust, type-safe code.

### UI Components Used
- `FlatList`: Efficiently renders the list of notes.
- `TextInput`: Used for the search bar, note title, and multiline note body.
- `Pressable`: Provides interactive buttons and note cards with native ripple feedback.
- `Switch`: Powers the dark/light mode toggle.
- `KeyboardAvoidingView`: Ensures the keyboard never overlaps the input fields during note editing.
- `ImageBackground`: Adds a subtle, stylish header image on the editor screen.

### Custom Hooks
- `useColorScheme()`: Automatically detects the system's preferred theme on startup.
- `useWindowDimensions()`: Dynamically calculates columns and padding based on screen width.

### Styling Strategy
- `StyleSheet.create()`: Used for all base styling.
- `StyleSheet.compose()`: Merges base styles with dynamic theme colors for the `NoteCard`.
- `StyleSheet.flatten()`: Combines array styles into a single object for complex input field styling.
- **Custom Fonts**: Integrates `@expo-google-fonts/poppins` for a modern typographic scale.
- **Icons**: Uses `@expo/vector-icons` (Ionicons) for intuitive visual cues.

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx      # Root layout, loads fonts and configures StatusBar
│   └── index.tsx        # Main screen containing both Listing and Editor views
├── components/
│   ├── NoteCard.tsx     # Reusable component for displaying note previews
│   ├── NoteForm.tsx     # The form for creating and editing notes
│   ├── SearchField.tsx  # Search input component with icon
│   └── ThemeToggle.tsx  # Switch component to toggle dark/light mode
└── constants/
    └── colors.ts        # Defines the DARK_PALETTE and LIGHT_PALETTE theme tokens
```

## Setup Instructions

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo Go app installed on your Android device, OR Android Studio for an emulator.

### 1. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd NOTES

# Install dependencies
npm install
```

### 2. Run the App

Since this app is specifically optimized for Android, you should run the Android script:

```bash
# Start the Expo development server for Android
npm run android
```

Alternatively, you can start the general Expo server:

```bash
npx expo start
```
Then, press `a` in your terminal to open it on an Android emulator, or scan the QR code with your Expo Go app on your physical device.

### 3. Build APK

This project is configured to build standalone APKs using EAS.

```bash
# Install EAS CLI globally if you haven't already
npm install -g eas-cli

# Login to your Expo account
eas login

# Build the APK
eas build -p android --profile preview
```
