import * as SQLite from 'expo-sqlite';
import type { Post, SyncOperation } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

export const initDatabase = async () => {
  db = await SQLite.openDatabaseAsync('app.db');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      updatedAt INTEGER NOT NULL,
      synced INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS sync_queue (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      entity TEXT NOT NULL,
      payload TEXT NOT NULL,
      timestamp INTEGER NOT NULL,
      retries INTEGER DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_posts_userId ON posts(userId);
    CREATE INDEX IF NOT EXISTS idx_posts_synced ON posts(synced);
    CREATE INDEX IF NOT EXISTS idx_sync_timestamp ON sync_queue(timestamp);
  `);

  return db;
};

export const getDatabase = () => {
  if (!db) throw new Error('Database not initialized');
  return db;
};

export const getAllPosts = async (): Promise<Post[]> => {
  const database = getDatabase();
  const rows = await database.getAllAsync<Post>('SELECT * FROM posts ORDER BY createdAt DESC');
  return rows.map((row) => ({ ...row, synced: Boolean(row.synced) }));
};

export const getPostById = async (id: string): Promise<Post | null> => {
  const database = getDatabase();
  const row = await database.getFirstAsync<Post>('SELECT * FROM posts WHERE id = ?', [id]);
  return row ? { ...row, synced: Boolean(row.synced) } : null;
};

export const insertPost = async (post: Post): Promise<void> => {
  const database = getDatabase();
  await database.runAsync(
    'INSERT INTO posts (id, userId, title, content, createdAt, updatedAt, synced) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [post.id, post.userId, post.title, post.content, post.createdAt, post.updatedAt, post.synced ? 1 : 0]
  );
};

export const updatePost = async (id: string, updates: Partial<Post>): Promise<void> => {
  const database = getDatabase();
  const fields = Object.keys(updates)
    .map((key) => `${key} = ?`)
    .join(', ');
  const values = [...Object.values(updates), id];
  await database.runAsync(`UPDATE posts SET ${fields} WHERE id = ?`, values);
};

export const deletePost = async (id: string): Promise<void> => {
  const database = getDatabase();
  await database.runAsync('DELETE FROM posts WHERE id = ?', [id]);
};

export const addToSyncQueue = async (operation: SyncOperation): Promise<void> => {
  const database = getDatabase();
  await database.runAsync(
    'INSERT INTO sync_queue (id, type, entity, payload, timestamp, retries) VALUES (?, ?, ?, ?, ?, ?)',
    [
      operation.id,
      operation.type,
      operation.entity,
      JSON.stringify(operation.payload),
      operation.timestamp,
      operation.retries,
    ]
  );
};

export const getSyncQueue = async (): Promise<SyncOperation[]> => {
  const database = getDatabase();
  const rows = await database.getAllAsync<Omit<SyncOperation, 'payload'> & { payload: string }>(
    'SELECT * FROM sync_queue ORDER BY timestamp ASC'
  );
  return rows.map((row) => ({ ...row, payload: JSON.parse(row.payload) }));
};

export const removeSyncOperation = async (id: string): Promise<void> => {
  const database = getDatabase();
  await database.runAsync('DELETE FROM sync_queue WHERE id = ?', [id]);
};

export const seedDatabase = async (): Promise<void> => {
  const existingPosts = await getAllPosts();

  if (existingPosts.length > 0) return;

  const now = Date.now();
  const posts: Post[] = [
    {
      id: '1',
      userId: 'user1',
      title: 'React Native Performance',
      content: 'Optimizing FlatList with memoization and getItemLayout for better scrolling performance.',
      createdAt: now - 3600000,
      updatedAt: now - 3600000,
      synced: true,
    },
    {
      id: '2',
      userId: 'user1',
      title: 'Hermes Engine Benefits',
      content: 'Hermes reduces startup time and memory usage in React Native applications.',
      createdAt: now - 7200000,
      updatedAt: now - 7200000,
      synced: true,
    },
    {
      id: '3',
      userId: 'user2',
      title: 'Offline-First Architecture',
      content: 'Using SQLite and sync queue for robust offline data management.',
      createdAt: now - 10800000,
      updatedAt: now - 10800000,
      synced: true,
    },
    {
      id: '4',
      userId: 'user2',
      title: 'Native Modules Integration',
      content: 'Creating custom native modules for iOS and Android with TypeScript bindings.',
      createdAt: now - 14400000,
      updatedAt: now - 14400000,
      synced: true,
    },
    {
      id: '5',
      userId: 'user3',
      title: 'State Management with Zustand',
      content: 'Lightweight and efficient state management without boilerplate.',
      createdAt: now - 18000000,
      updatedAt: now - 18000000,
      synced: true,
    },
  ];

  for (const post of posts) {
    await insertPost(post);
  }
};
