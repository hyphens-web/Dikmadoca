import db from './db';

export interface Log {
  id: number;
  action: string;
  collaborator_id: number | null;
  user_id: number;
  details: string;
  created_at: string;
  user_name?: string;
  collaborator_name?: string;
}

export function getAllLogs(): Log[] {
  return db.prepare(`
    SELECT 
      l.*,
      u.name as user_name,
      c.full_name as collaborator_name
    FROM logs l
    LEFT JOIN users u ON l.user_id = u.id
    LEFT JOIN collaborators c ON l.collaborator_id = c.id
    ORDER BY l.created_at DESC
  `).all() as Log[];
}
