import sqlite3 from 'sqlite3';import { open, Database } from 'sqlite';
import path from 'path';

let db: Database | null = null;

export async function getDb(): Promise<Database> {
  if (db) {
    return db;
  }

  const dbPath = path.resolve(process.cwd(), 'dev.db');

  db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS TrackerItem (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      description TEXT,
      acquiredAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}