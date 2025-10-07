declare module 'zustand' {
  export function create<T>(
    stateCreator: (set: (partial: Partial<T> | ((state: T) => Partial<T>)) => void) => T
  ): () => T;
}

declare module '@react-native-community/netinfo' {
  export interface NetInfoState {
    isConnected: boolean | null;
  }

  export function addEventListener(listener: (state: NetInfoState) => void): () => void;
  export function fetch(): Promise<NetInfoState>;
}

declare module '@tanstack/react-query' {
  import type { ReactNode } from 'react';

  export class QueryClient {
    constructor(config?: unknown);
  }

  export interface QueryClientProviderProps {
    client: QueryClient;
    children: ReactNode;
  }

  export function QueryClientProvider(props: QueryClientProviderProps): JSX.Element;
}
