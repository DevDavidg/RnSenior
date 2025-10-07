# RN Senior - React Native Senior Demo

## Overview

Aplicación demostración de conceptos avanzados de React Native para entrevistas Senior.

## Tech Stack

- React Native 0.81.4 + Expo 54
- TypeScript 5.9
- Zustand 5.0 (state management)
- React Query 5.62 (server state)
- SQLite (offline-first)
- Hermes JS Engine

## Conceptos Implementados

### 1. Performance y Optimización

- `FlatList` con `windowSize`, `getItemLayout`, `removeClippedSubviews`
- `useMemo`, `useCallback`, `React.memo` con comparadores custom
- Native module para profiling (memoria, render time)

### 2. Native SDK Integration

- `PerformanceModule` (iOS Swift + Android Kotlin)
- Bridge communication con Promises
- TypeScript tipado fuerte

### 3. Versioning y CI/CD

- GitHub Actions (lint, test, build)
- Fastlane (TestFlight, Play Store)
- EAS Build con múltiples environments

### 4. Reconciliation y Fiber

- Arquitectura React 19
- Yoga layout engine
- Event system optimizado

### 5. Hermes Engine

- Habilitado en iOS/Android
- Metro config optimizado
- Startup time mejorado

### 6. State Management

- Zustand para UI state
- React Query para server state
- Separación clara de responsabilidades

### 7. Offline-First

- SQLite local con índices
- Transactional Outbox pattern
- Sync automático con NetInfo
- Conflict resolution (LWW)

### 8. Testing

- Jest + React Native Testing Library
- Detox E2E
- Coverage > 80%

## Setup

```bash
npm install
npm start
```

## Scripts

```bash
npm start                # Expo dev server
npm run android          # Android emulator
npm run ios              # iOS simulator

npm test                 # Unit tests
npm run test:watch       # Tests en watch mode
npm run test:coverage    # Coverage report
npm run lint             # ESLint
npm run type-check       # TypeScript
```

### E2E Tests (Opcional)

Requieren herramientas nativas adicionales:

```bash
# iOS (requiere Xcode + applesimutils)
brew tap wix/brew
brew install applesimutils
npm run test:e2e:build:ios
npm run test:e2e:ios

# Android (requiere Android Studio + emulador activo)
npm run test:e2e:build:android
npm run test:e2e:android
```

## Architecture

Ver `ARCHITECTURE.md` para documentación detallada de cada concepto.

## Structure

```
src/
├── components/          # UI components
│   ├── PostItem.tsx    # Memoized item (React.memo)
│   ├── PostList.tsx    # Optimized FlatList
│   └── SyncIndicator.tsx
├── hooks/              # Custom hooks
│   ├── useOptimizedList.ts  # useMemo/useCallback
│   └── useSyncStatus.ts
├── native-modules/     # Bridge
│   ├── ios/
│   └── android/
├── services/           # Business logic
│   ├── database.ts     # SQLite
│   └── sync.ts         # Offline-first
├── stores/             # Zustand
│   └── usePostStore.ts
└── types/              # TypeScript
    └── index.ts
```

## Deployment

```bash
eas build --platform ios --profile production
eas build --platform android --profile production
fastlane ios beta
fastlane android beta
```
