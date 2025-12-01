import bcrypt from 'bcryptjs';
import db from './db';

export type UserRole = 'admin_master' | 'admin_cadastro';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export async function verifyCredentials(email: string, password: string): Promise<User | null> {
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
  
  if (!user) return null;
  
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return null;
  
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function createUser(name: string, email: string, password: string, role: UserRole) {
  const hashedPassword = await bcrypt.hash(password, 10);
  
  const result = db.prepare(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)'
  ).run(name, email, hashedPassword, role);
  
  return result.lastInsertRowid;
}

export function getUser(id: number): User | null {
  const user = db.prepare('SELECT id, name, email, role FROM users WHERE id = ?').get(id) as any;
  return user || null;
}

export function getAllAdmins() {
  return db.prepare('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC').all();
}
