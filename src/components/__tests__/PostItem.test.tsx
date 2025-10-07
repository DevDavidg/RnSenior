import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { PostItem } from '../PostItem';
import type { Post } from '../../types';

describe('PostItem', () => {
  const mockPost: Post = {
    id: '1',
    userId: 'user1',
    title: 'Test Post',
    content: 'Test content',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    synced: true,
  };

  const mockOnPress = jest.fn();

  beforeEach(() => {
    mockOnPress.mockClear();
  });

  it('renders post correctly', () => {
    const { getByText } = render(<PostItem post={mockPost} onPress={mockOnPress} />);

    expect(getByText('Test Post')).toBeTruthy();
    expect(getByText('Test content')).toBeTruthy();
  });

  it('calls onPress when tapped', () => {
    const { getByText } = render(<PostItem post={mockPost} onPress={mockOnPress} />);

    fireEvent.press(getByText('Test Post'));
    expect(mockOnPress).toHaveBeenCalledWith('1');
  });

  it('shows badge for unsynced post', () => {
    const unsyncedPost = { ...mockPost, synced: false };
    const { getByTestId } = render(<PostItem post={unsyncedPost} onPress={mockOnPress} />);

    expect(getByTestId('unsync-badge')).toBeTruthy();
  });
});
