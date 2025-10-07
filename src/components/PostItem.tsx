import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Post } from '../types';

interface PostItemProps {
  post: Post;
  onPress: (id: string) => void;
}

const PostItemComponent = ({ post, onPress }: PostItemProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(post.id)} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {post.title}
        </Text>
        {!post.synced && <View style={styles.badge} testID="unsync-badge" />}
      </View>
      <Text style={styles.content} numberOfLines={2}>
        {post.content}
      </Text>
      <Text style={styles.date}>{new Date(post.createdAt).toLocaleDateString()}</Text>
    </TouchableOpacity>
  );
};

export const PostItem = memo(PostItemComponent, (prev, next) => {
  return (
    prev.post.id === next.post.id &&
    prev.post.updatedAt === next.post.updatedAt &&
    prev.post.synced === next.post.synced
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
  },
  badge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ff9500',
    marginLeft: 8,
  },
  content: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
});
