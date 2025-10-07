import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PostList } from './src/components/PostList';
import { SyncIndicator } from './src/components/SyncIndicator';
import { usePostStore } from './src/stores/usePostStore';
import { initDatabase, getAllPosts, seedDatabase } from './src/services/database';
import { syncService } from './src/services/sync';

const queryClient = new QueryClient();

function MainApp() {
  const { posts, setPosts, setSelectedPost } = usePostStore();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const setup = async () => {
      await initDatabase();
      await seedDatabase();
      syncService.init();
      const loadedPosts = await getAllPosts();
      setPosts(loadedPosts);
    };

    setup();
  }, [setPosts]);

  const handlePostPress = (id: string) => {
    setSelectedPost(id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.search}
          placeholder="Search posts..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          testID="search-input"
        />
        <SyncIndicator />
      </View>
      <PostList posts={posts} onPostPress={handlePostPress} searchQuery={searchQuery} />
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainApp />
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    gap: 12,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
  },
  search: {
    flex: 1,
    height: 40,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
});
