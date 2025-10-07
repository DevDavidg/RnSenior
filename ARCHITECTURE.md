# RN Senior - Architecture Documentation

## 1. Performance y Optimización

### FlatList Optimizations

**Ubicación**: `src/components/PostList.tsx`

- `windowSize={10}`: Controla cuántas pantallas renderizar fuera del viewport
- `maxToRenderPerBatch={10}`: Items por batch de renderizado
- `initialNumToRender={15}`: Items iniciales para reducir blank area
- `removeClippedSubviews`: Desmonta vistas fuera del viewport
- `getItemLayout`: Altura fija para skip measurement (120px)

### Memoization

**Ubicación**: `src/components/PostItem.tsx`

- `React.memo` con comparación custom (id, updatedAt, synced)
- Previene re-renders innecesarios en lista grande

**Ubicación**: `src/hooks/useOptimizedList.ts`

- `useMemo` para filtrado de lista (solo recalcula si data/query cambia)
- `useCallback` para keyExtractor y getItemLayout (referencias estables)

### Performance Monitoring

**Ubicación**: `src/native-modules/PerformanceModule.ts`

- Native module para métricas de memoria y render time
- Implementación iOS: `src/native-modules/ios/PerformanceModule.swift`
- Implementación Android: `src/native-modules/android/PerformanceModule.kt`

## 2. Integración de SDKs Nativos

### Native Module: PerformanceModule

**Bridge Communication**:

- Promises para operaciones async
- Tipado TypeScript fuerte en `PerformanceModule.ts`
- iOS: Swift + Objective-C bridge (`PerformanceModule.m`)
- Android: Kotlin con ReactPackage

**Funciones expuestas**:

- `measureRenderTime(componentName)`: Mide tiempo de render
- `getMemoryUsage()`: Memoria usada/total
- `clearCache()`: Limpia caché nativa

**Setup**:

- iOS: CocoaPods via `PerformanceModule.m`
- Android: `PerformancePackage.kt` registrado en MainApplication

## 3. Versioning y CI/CD

### Versioning

**Ubicación**: `app.json`

- iOS: `buildNumber` + `version`
- Android: `versionCode` + `version`
- Semantic versioning: MAJOR.MINOR.PATCH

### CI/CD Pipeline

**Ubicación**: `.github/workflows/ci.yml`

- Lint → Type-check → Test → Build
- Cobertura de tests con Codecov
- Artifacts: APK/IPA en cada build

**Ubicación**: `fastlane/Fastfile`

- `ios:beta`: TestFlight deployment
- `android:beta`: Play Store Beta track
- Auto increment build numbers

### Environments

**Ubicación**: `eas.json`

- Development: dev-api.example.com
- Staging: staging-api.example.com
- Production: api.example.com

## 4. React Reconciliation

### Fiber y Virtual DOM

- App usa Fiber architecture de React 19
- Shadow Tree en RN vs DOM tree en web
- Reconciliation en dos fases: render → commit

### Yoga Layout Engine

- Flexbox en RN powered by Yoga
- Layout calculado en C++ para performance
- StyleSheet optimiza creación de estilos

### Event System

- Eventos sintéticos vs DOM events
- Responder system para gestos complejos
- TouchableOpacity usa gesture responder

## 5. Hermes

### Configuración

**Ubicación**: `app.json`

- `jsEngine: "hermes"` habilitado iOS/Android
- Bytecode precompilado en build time

### Beneficios

- Startup time ~2x más rápido
- Memoria ~50% menos que JSC
- TTI (Time to Interactive) mejorado

### Metro Config

**Ubicación**: `metro.config.js`

- Minifier config para Hermes
- keep_classnames/fnames para debugging

## 6. Gestión de Estado

### Zustand

**Ubicación**: `src/stores/usePostStore.ts`

- State management minimalista
- Slices separados por dominio
- No boilerplate, API simple

### React Query

**Ubicación**: `App.tsx` (QueryClientProvider)

- Server state vs client state
- Cache automático, refetch, mutations
- Ideal para sincronización con API

**Por qué Zustand + React Query**:

- Zustand: UI state local (filtros, modales)
- React Query: Server state (posts, users)
- Separación clara de responsabilidades

## 7. Estrategias Offline-First

### Local Database

**Ubicación**: `src/services/database.ts`

- SQLite con expo-sqlite
- Schema normalizado con índices
- Posts + sync_queue tables

### Sync Strategy

**Ubicación**: `src/services/sync.ts`

- Transactional Outbox pattern
- Queue persistente para operaciones offline
- Sync automático al reconectar (NetInfo)

### Conflict Resolution

- Last-Write-Wins (LWW) con timestamp
- Flag `synced` en cada record
- Retry mechanism con backoff

### Connection Monitoring

**Ubicación**: `src/hooks/useSyncStatus.ts`

- NetInfo listener para cambios de conectividad
- UI indicator en `SyncIndicator.tsx`

## 8. Testing

### Unit Tests

**Ubicación**: `src/components/__tests__/PostItem.test.tsx`

- React Native Testing Library
- Componentes aislados con mocks

**Ubicación**: `src/services/__tests__/database.test.ts`

- Lógica de negocio pura
- DB mocked en jest.setup.ts

### E2E Tests

**Ubicación**: `e2e/posts.test.ts`

- Detox para flujos completos
- Offline scenarios simulados
- Device APIs mocked

### Coverage

**Configuración**: `package.json` (jest config)

- Collecta de src/\*_/_.{ts,tsx}
- Excluye tests y **tests**
- CI gate: mínimo coverage requerido

### Test Pyramid

- Unit: 70% (componentes, hooks, services)
- Integration: 20% (stores + DB)
- E2E: 10% (critical flows)

## Tech Stack Summary

- **React Native**: 0.81.4
- **Expo**: ~54.0.12
- **TypeScript**: ~5.9.2
- **State**: Zustand 5.0 + React Query 5.62
- **DB**: expo-sqlite 15.0
- **Testing**: Jest 29 + Detox 20 + Testing Library 12
- **CI/CD**: GitHub Actions + Fastlane
- **JS Engine**: Hermes

## Scripts

```bash
npm start           # Expo dev server
npm run android     # Android emulator
npm run ios         # iOS simulator
npm test            # Unit tests
npm run test:e2e    # E2E tests
npm run lint        # ESLint
npm run type-check  # TypeScript validation
```
