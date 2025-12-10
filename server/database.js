import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database(path.join(__dirname, 'cyclone_sentinel.db'));

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database schema
export function initializeDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // User locations and risk profiles
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_profiles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      pincode TEXT,
      city TEXT,
      state TEXT,
      elderly_at_home BOOLEAN DEFAULT 0,
      children_at_home BOOLEAN DEFAULT 0,
      low_lying_area BOOLEAN DEFAULT 0,
      has_vehicle BOOLEAN DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Family members
  db.exec(`
    CREATE TABLE IF NOT EXISTS family_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      relation TEXT NOT NULL,
      contact TEXT NOT NULL,
      contact_type TEXT DEFAULT 'phone',
      location TEXT,
      status TEXT DEFAULT 'pending',
      last_alert DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Alerts
  db.exec(`
    CREATE TABLE IF NOT EXISTS alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      reason TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      sent_to INTEGER DEFAULT 0,
      received_by INTEGER DEFAULT 0,
      actions TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Notification preferences
  db.exec(`
    CREATE TABLE IF NOT EXISTS notification_preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      email_alerts BOOLEAN DEFAULT 1,
      sms_alerts BOOLEAN DEFAULT 1,
      push_notifications BOOLEAN DEFAULT 1,
      weekly_digest BOOLEAN DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  console.log('Database initialized successfully');
}

// User operations
export const userDb = {
  create: (name, email, password, phone) => {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const stmt = db.prepare(
      'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)'
    );
    const result = stmt.run(name, email, hashedPassword, phone);
    return result.lastInsertRowid;
  },

  findByEmail: (email) => {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email);
  },

  findById: (id) => {
    const stmt = db.prepare('SELECT id, name, email, phone, created_at FROM users WHERE id = ?');
    return stmt.get(id);
  },

  update: (id, data) => {
    const { name, email, phone } = data;
    const stmt = db.prepare('UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?');
    return stmt.run(name, email, phone, id);
  },

  updatePassword: (id, newPassword) => {
    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    const stmt = db.prepare('UPDATE users SET password = ? WHERE id = ?');
    return stmt.run(hashedPassword, id);
  },

  verifyPassword: (password, hashedPassword) => {
    return bcrypt.compareSync(password, hashedPassword);
  },
};

// User profile operations
export const profileDb = {
  create: (userId, profileData) => {
    const stmt = db.prepare(`
      INSERT INTO user_profiles (user_id, pincode, city, state, elderly_at_home,
        children_at_home, low_lying_area, has_vehicle)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      userId,
      profileData.pincode,
      profileData.city,
      profileData.state,
      profileData.elderlyAtHome ? 1 : 0,
      profileData.childrenAtHome ? 1 : 0,
      profileData.lowLyingArea ? 1 : 0,
      profileData.hasVehicle ? 1 : 0
    );
  },

  findByUserId: (userId) => {
    const stmt = db.prepare('SELECT * FROM user_profiles WHERE user_id = ?');
    return stmt.get(userId);
  },

  update: (userId, profileData) => {
    const stmt = db.prepare(`
      UPDATE user_profiles
      SET pincode = ?, city = ?, state = ?, elderly_at_home = ?,
          children_at_home = ?, low_lying_area = ?, has_vehicle = ?
      WHERE user_id = ?
    `);
    return stmt.run(
      profileData.pincode,
      profileData.city,
      profileData.state,
      profileData.elderlyAtHome ? 1 : 0,
      profileData.childrenAtHome ? 1 : 0,
      profileData.lowLyingArea ? 1 : 0,
      profileData.hasVehicle ? 1 : 0,
      userId
    );
  },
};

// Family member operations
export const familyDb = {
  create: (userId, memberData) => {
    const stmt = db.prepare(`
      INSERT INTO family_members (user_id, name, relation, contact, contact_type, location)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      userId,
      memberData.name,
      memberData.relation,
      memberData.contact,
      memberData.contactType || 'phone',
      memberData.location || 'Unknown'
    );
    return result.lastInsertRowid;
  },

  findByUserId: (userId) => {
    const stmt = db.prepare('SELECT * FROM family_members WHERE user_id = ? ORDER BY created_at DESC');
    return stmt.all(userId);
  },

  findById: (id) => {
    const stmt = db.prepare('SELECT * FROM family_members WHERE id = ?');
    return stmt.get(id);
  },

  update: (id, memberData) => {
    const stmt = db.prepare(`
      UPDATE family_members
      SET name = ?, relation = ?, contact = ?, contact_type = ?, location = ?
      WHERE id = ?
    `);
    return stmt.run(
      memberData.name,
      memberData.relation,
      memberData.contact,
      memberData.contactType,
      memberData.location,
      id
    );
  },

  updateStatus: (id, status, lastAlert) => {
    const stmt = db.prepare('UPDATE family_members SET status = ?, last_alert = ? WHERE id = ?');
    return stmt.run(status, lastAlert, id);
  },

  delete: (id) => {
    const stmt = db.prepare('DELETE FROM family_members WHERE id = ?');
    return stmt.run(id);
  },
};

// Alert operations
export const alertDb = {
  create: (userId, alertData) => {
    const stmt = db.prepare(`
      INSERT INTO alerts (user_id, type, title, reason, sent_to, received_by, actions)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      userId,
      alertData.type,
      alertData.title,
      alertData.reason,
      alertData.sentTo || 0,
      alertData.receivedBy || 0,
      JSON.stringify(alertData.actions || [])
    );
    return result.lastInsertRowid;
  },

  findByUserId: (userId, limit = 50) => {
    const stmt = db.prepare(`
      SELECT * FROM alerts WHERE user_id = ?
      ORDER BY timestamp DESC LIMIT ?
    `);
    const alerts = stmt.all(userId, limit);
    return alerts.map(alert => ({
      ...alert,
      actions: JSON.parse(alert.actions),
    }));
  },

  findById: (id) => {
    const stmt = db.prepare('SELECT * FROM alerts WHERE id = ?');
    const alert = stmt.get(id);
    if (alert) {
      alert.actions = JSON.parse(alert.actions);
    }
    return alert;
  },
};

// Notification preferences
export const notificationDb = {
  create: (userId) => {
    const stmt = db.prepare(`
      INSERT INTO notification_preferences (user_id)
      VALUES (?)
    `);
    return stmt.run(userId);
  },

  findByUserId: (userId) => {
    const stmt = db.prepare('SELECT * FROM notification_preferences WHERE user_id = ?');
    return stmt.get(userId);
  },

  update: (userId, prefs) => {
    const stmt = db.prepare(`
      UPDATE notification_preferences
      SET email_alerts = ?, sms_alerts = ?, push_notifications = ?, weekly_digest = ?
      WHERE user_id = ?
    `);
    return stmt.run(
      prefs.emailAlerts ? 1 : 0,
      prefs.smsAlerts ? 1 : 0,
      prefs.pushNotifications ? 1 : 0,
      prefs.weeklyDigest ? 1 : 0,
      userId
    );
  },
};

export default db;
