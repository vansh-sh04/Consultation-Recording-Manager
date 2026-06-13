import sqlite3 from 'sqlite3';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, 'pundit_ji.db');
const db = new sqlite3.Database(dbPath);

// Promisify database methods for clean async/await code
export const query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

export const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

export const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
};

// Initialize schema
export const initDatabase = async () => {
  // Enable foreign keys
  await run('PRAGMA foreign_keys = ON');

  // Create Users Table
  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Customers Table
  await run(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Self-healing migration: Add notes column to customers if missing in existing db
  try {
    await run('ALTER TABLE customers ADD COLUMN notes TEXT');
  } catch (e) {
    // Column already exists, ignore
  }

  // Self-healing migration: Add recommendations column to customers if missing
  try {
    await run('ALTER TABLE customers ADD COLUMN recommendations TEXT');
  } catch (e) {
    // Column already exists, ignore
  }

  // Create Consultations Table
  await run(`
    CREATE TABLE IF NOT EXISTS consultations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      consultant_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      concern TEXT NOT NULL,
      status TEXT NOT NULL,
      recording_url TEXT,
      duration_seconds INTEGER,
      transcript_text TEXT,
      transcript_segments TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
      FOREIGN KEY (consultant_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Self-healing migration: Add timestamped_notes column to consultations if missing
  try {
    await run('ALTER TABLE consultations ADD COLUMN timestamped_notes TEXT');
  } catch (e) {
    // Column already exists, ignore
  }

  // Create Recommendations Table
  await run(`
    CREATE TABLE IF NOT EXISTS recommendations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      consultation_id INTEGER NOT NULL,
      product_name TEXT NOT NULL,
      product_type TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (consultation_id) REFERENCES consultations(id) ON DELETE CASCADE
    )
  `);

  // Create Follow-Ups Table
  await run(`
    CREATE TABLE IF NOT EXISTS followups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      consultation_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      notes TEXT,
      status TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (consultation_id) REFERENCES consultations(id) ON DELETE CASCADE
    )
  `);

  console.log('Database initialized successfully.');
};

export default db;
