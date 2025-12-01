import db from './db';

export interface Collaborator {
  id: number;
  full_name: string;
  department: string;
  position: string;
  created_at: string;
  created_by: number;
  creator_name?: string;
}

export function createCollaborator(
  fullName: string,
  department: string,
  position: string,
  createdBy: number
) {
  const result = db.prepare(
    'INSERT INTO collaborators (full_name, department, position, created_by) VALUES (?, ?, ?, ?)'
  ).run(fullName, department, position, createdBy);

  // Registrar log
  db.prepare(
    'INSERT INTO logs (action, collaborator_id, user_id, details) VALUES (?, ?, ?, ?)'
  ).run('CREATE', result.lastInsertRowid, createdBy, `Colaborador ${fullName} cadastrado`);

  return result.lastInsertRowid;
}

export function getAllCollaborators(): Collaborator[] {
  return db.prepare(`
    SELECT c.*, u.name as creator_name 
    FROM collaborators c 
    LEFT JOIN users u ON c.created_by = u.id 
    ORDER BY c.created_at DESC
  `).all() as Collaborator[];
}

export function getCollaborator(id: number): Collaborator | null {
  return db.prepare(`
    SELECT c.*, u.name as creator_name 
    FROM collaborators c 
    LEFT JOIN users u ON c.created_by = u.id 
    WHERE c.id = ?
  `).get(id) as Collaborator | null;
}

export function updateCollaborator(
  id: number,
  fullName: string,
  department: string,
  position: string,
  userId: number
) {
  db.prepare(
    'UPDATE collaborators SET full_name = ?, department = ?, position = ? WHERE id = ?'
  ).run(fullName, department, position, id);

  // Registrar log
  db.prepare(
    'INSERT INTO logs (action, collaborator_id, user_id, details) VALUES (?, ?, ?, ?)'
  ).run('UPDATE', id, userId, `Colaborador ${fullName} atualizado`);
}

export function deleteCollaborator(id: number, userId: number) {
  const collab = getCollaborator(id);
  
  db.prepare('DELETE FROM collaborators WHERE id = ?').run(id);

  // Registrar log
  db.prepare(
    'INSERT INTO logs (action, collaborator_id, user_id, details) VALUES (?, ?, ?, ?)'
  ).run('DELETE', id, userId, `Colaborador ${collab?.full_name} excluído`);
}
