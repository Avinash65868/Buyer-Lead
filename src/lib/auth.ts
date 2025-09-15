
export type User = { id: string; name: string; email?: string; isAdmin?: boolean };

export function getDemoUser(): User {
  // Replace with Own Postgress USer who have access to edit,delete, add Entry in Buyer Table
  return { id: 'postgres', name: 'Demo User', email: 'demo@example.com' };
}

export function requireUser() {
  return getDemoUser();
}
