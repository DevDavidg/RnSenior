import React, { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { PostItem } from './PostItem';
import { useOptimizedList } from '../hooks/useOptimizedList';
import type { Post } from '../types';

interface PostListProps {
  posts: Post[];
  onPostPress: (id: string) => void;
  searchQuery?: string;
}

export const PostList = ({ posts, onPostPress, searchQuery }: PostListProps) => {
  const { filteredData, keyExtractor, getItemLayout } = useOptimizedList({
    data: posts,
    searchQuery,
  });

  const renderItem = useCallback(
    ({ item }: { item: Post }) => <PostItem post={item} onPress={onPostPress} />,
    [onPostPress]
  );

  return (
    <FlatList
      data={filteredData}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      windowSize={10}
      maxToRenderPerBatch={10}
      initialNumToRender={15}
      removeClippedSubviews
      contentContainerStyle={styles.content}
    />
  );
};

const styles = StyleSheet.create({
  content: {
    paddingVertical: 8,
  },
});
