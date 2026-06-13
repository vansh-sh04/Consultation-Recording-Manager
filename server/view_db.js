// Pundit Ji CRM - DB Viewer Utility
import sqlite3 from 'sqlite3';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = join(__dirname, 'pundit_ji.db');

const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    process.exit(1);
  }
});

const queryTable = (tableName) => {
  return new Promise((resolve) => {
    db.all(`SELECT * FROM ${tableName}`, [], (err, rows) => {
      if (err) {
        console.error(`Error querying table ${tableName}:`, err.message);
        resolve([]);
      } else {
        resolve(rows);
      }
    });
  });
};

const run = async () => {
  console.log('\n=========================================');
  console.log(' PUNDIT JI CRM - DATABASE RECORDS VIEW');
  console.log('=========================================\n');

  console.log('1. USERS (Consultants)');
  const users = await queryTable('users');
  if (users.length > 0) {
    // Hide password hashes for cleaner viewing
    const cleanUsers = users.map(u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, created_at: u.created_at }));
    console.table(cleanUsers);
  } else {
    console.log('No users found.\n');
  }

  console.log('\n2. CUSTOMERS');
  const customers = await queryTable('customers');
  if (customers.length > 0) {
    console.table(customers);
  } else {
    console.log('No customers found.\n');
  }

  console.log('\n3. CONSULTATIONS');
  const consultations = await queryTable('consultations');
  if (consultations.length > 0) {
    // Truncate transcripts and notes for presentation formatting
    const cleanConsultations = consultations.map(c => ({
      id: c.id,
      customer_id: c.customer_id,
      date: c.date,
      concern: c.concern,
      status: c.status,
      duration: c.duration_seconds ? `${c.duration_seconds}s` : '0s',
      notes: c.notes ? (c.notes.length > 40 ? c.notes.substring(0, 40) + '...' : c.notes) : ''
    }));
    console.table(cleanConsultations);
  } else {
    console.log('No consultations found.\n');
  }

  console.log('\n4. PRODUCT RECOMMENDATIONS');
  const recommendations = await queryTable('recommendations');
  if (recommendations.length > 0) {
    console.table(recommendations);
  } else {
    console.log('No recommendations logged.\n');
  }

  console.log('\n5. FOLLOW-UPS');
  const followups = await queryTable('followups');
  if (followups.length > 0) {
    console.table(followups);
  } else {
    console.log('No follow-ups scheduled.\n');
  }

  db.close();
};

run();
