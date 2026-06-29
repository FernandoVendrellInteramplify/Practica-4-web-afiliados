import db from "@/lib/db";
import type { User } from "@/types/database";

export function getUserByEmail(email: string): User | undefined {
  return db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email) as User | undefined;
}

export function getUserById(id: number): User | undefined {
  return db
    .prepare("SELECT * FROM users WHERE id = ?")
    .get(id) as User | undefined;
}

export type UserListItem = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor";
};

export function getAllUsers(): UserListItem[] {
  return db
    .prepare(
      `
      SELECT
        id,
        name,
        email,
        role
      FROM users
      ORDER BY
        role DESC,
        name ASC
      `
    )
    .all() as UserListItem[];
}