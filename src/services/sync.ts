import NetInfo from '@react-native-community/netinfo';
import { addToSyncQueue, getSyncQueue, removeSyncOperation, updatePost as updatePostDb } from './database';
import type { SyncOperation } from '../types';

interface NetInfoState {
  isConnected: boolean | null;
}

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.example.com';

export const syncService = {
  isOnline: false,
  listeners: new Set<() => void>(),

  init() {
    NetInfo.addEventListener((state: NetInfoState) => {
      const wasOffline = !this.isOnline;
      this.isOnline = state.isConnected ?? false;

      if (wasOffline && this.isOnline) {
        this.processSyncQueue();
      }

      this.listeners.forEach((listener) => listener());
    });
  },

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  },

  async queueOperation(operation: Omit<SyncOperation, 'id' | 'timestamp' | 'retries'>) {
    const syncOp: SyncOperation = {
      ...operation,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      retries: 0,
    };

    await addToSyncQueue(syncOp);

    if (this.isOnline) {
      this.processSyncQueue();
    }
  },

  async processSyncQueue() {
    const queue = await getSyncQueue();

    for (const operation of queue) {
      try {
        await this.executeOperation(operation);
        await removeSyncOperation(operation.id);

        if (operation.entity === 'POST' && 'id' in operation.payload) {
          await updatePostDb(operation.payload.id as string, { synced: true });
        }
      } catch (error) {
        console.error('Sync failed:', error);
      }
    }
  },

  async executeOperation(operation: SyncOperation) {
    const endpoint = `${API_URL}/${operation.entity.toLowerCase()}s`;
    let url = endpoint;
    let method = 'POST';

    if (operation.type === 'UPDATE' || operation.type === 'DELETE') {
      url = `${endpoint}/${operation.payload.id}`;
      method = operation.type === 'UPDATE' ? 'PUT' : 'DELETE';
    }

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: method !== 'DELETE' ? JSON.stringify(operation.payload) : undefined,
    });

    if (!response.ok) throw new Error(`Sync failed: ${response.status}`);
  },
};
