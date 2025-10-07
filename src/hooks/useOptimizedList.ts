import { useCallback, useMemo } from 'react';
import type { Post } from '../types';

interface UseOptimizedListProps {
  data: Post[];
  searchQuery?: string;
}

export const useOptimizedList = ({ data, searchQuery = '' }: UseOptimizedListProps) => {
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;

    const query = searchQuery.toLowerCase();
    return data.filter(
      (item) => item.title.toLowerCase().includes(query) || item.content.toLowerCase().includes(query)
    );
  }, [data, searchQuery]);

  const keyExtractor = useCallback((item: Post) => item.id, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<Post> | null | undefined, index: number) => ({
      length: 120,
      offset: 120 * index,
      index,
    }),
    []
  );

  return {
    filteredData,
    keyExtractor,
    getItemLayout,
  };
};
