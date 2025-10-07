import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSyncStatus } from '../hooks/useSyncStatus';

export const SyncIndicator = () => {
  const { isOnline } = useSyncStatus();

  return (
    <View style={[styles.container, isOnline ? styles.online : styles.offline]}>
      <View style={[styles.dot, isOnline ? styles.dotOnline : styles.dotOffline]} />
      <Text style={styles.text}>{isOnline ? 'Online' : 'Offline'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  online: {
    backgroundColor: '#e8f5e9',
  },
  offline: {
    backgroundColor: '#fff3e0',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  dotOnline: {
    backgroundColor: '#4caf50',
  },
  dotOffline: {
    backgroundColor: '#ff9800',
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
  },
});
