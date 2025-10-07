import '@testing-library/react-native/extend-expect';

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: () => Promise.resolve(),
  getItem: () => Promise.resolve(null),
  removeItem: () => Promise.resolve(),
  clear: () => Promise.resolve(),
}));

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: () => () => {},
  fetch: () => Promise.resolve({ isConnected: true }),
}));

jest.mock('expo-sqlite', () => ({
  openDatabaseAsync: () =>
    Promise.resolve({
      execAsync: () => Promise.resolve(),
      runAsync: () => Promise.resolve({ changes: 0, lastInsertRowId: 0 }),
      getFirstAsync: () => Promise.resolve(null),
      getAllAsync: () => Promise.resolve([]),
    }),
}));
