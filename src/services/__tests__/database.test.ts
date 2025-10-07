import { initDatabase, insertPost, getAllPosts, getPostById } from '../database';
import type { Post } from '../../types';

describe('Database Service', () => {
  beforeEach(async () => {
    await initDatabase();
  });

  it('should initialize database', async () => {
    const db = await initDatabase();
    expect(db).toBeDefined();
  });

  it('should insert post without errors', async () => {
    const post: Post = {
      id: '1',
      userId: 'user1',
      title: 'Test',
      content: 'Content',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      synced: false,
    };

    await expect(insertPost(post)).resolves.not.toThrow();
  });

  it('should retrieve all posts', async () => {
    const posts = await getAllPosts();
    expect(Array.isArray(posts)).toBe(true);
  });

  it('should get post by id', async () => {
    const retrieved = await getPostById('1');
    expect(retrieved).toBeDefined();
  });
});
