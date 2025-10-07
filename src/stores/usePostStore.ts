import { create } from 'zustand';
import type { Post } from '../types';

interface PostState {
  posts: Post[];
  selectedPostId: string | null;
  addPost: (post: Post) => void;
  updatePost: (id: string, updates: Partial<Post>) => void;
  deletePost: (id: string) => void;
  setSelectedPost: (id: string | null) => void;
  setPosts: (posts: Post[]) => void;
}

type SetState = (partial: Partial<PostState> | ((state: PostState) => Partial<PostState>)) => void;

export const usePostStore = create<PostState>((set: SetState) => ({
  posts: [],
  selectedPostId: null,
  addPost: (post: Post) => set((state: PostState) => ({ posts: [...state.posts, post] })),
  updatePost: (id: string, updates: Partial<Post>) =>
    set((state: PostState) => ({
      posts: state.posts.map((p: Post) => (p.id === id ? { ...p, ...updates } : p)),
    })),
  deletePost: (id: string) =>
    set((state: PostState) => ({
      posts: state.posts.filter((p: Post) => p.id !== id),
    })),
  setSelectedPost: (id: string | null) => set({ selectedPostId: id }),
  setPosts: (posts: Post[]) => set({ posts }),
}));
