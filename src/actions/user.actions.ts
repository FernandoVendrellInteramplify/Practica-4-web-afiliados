"use server";

import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { revalidatePath } from "next/cache";

type UserRole = "admin" | "editor";

export async function createUser(formData: FormData) {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim().toLowerCase();
  const password = formData.get("password")?.toString();
  const role = formData.get("role")?.toString();

  if (!name || !email || !password || !role) {
    throw new Error("Faltan datos.");
  }

  // ¿Existe ya?
  const exists = db
    .prepare(
      `
      SELECT id
      FROM users
      WHERE email = ?
      LIMIT 1
      `
    )
    .get(email);

  if (exists) {
    throw new Error("Ya existe un usuario con ese correo.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  db.prepare(
    `
    INSERT INTO users (
      name,
      email,
      password,
      role
    )
    VALUES (?, ?, ?, ?)
    `
  ).run(
    name,
    email,
    hashedPassword,
    role
  );

  revalidatePath("/admin/users");
}

export async function updateUser(
  id: number,
  data: {
    name?: string;
    email?: string;
    role?: UserRole;
  }
) {
  return db
    .prepare(
      `
      UPDATE users
      SET
        name = ?,
        email = ?,
        role = ?
      WHERE id = ?
    `
    )
    .run(
      data.name,
      data.email,
      data.role,
      id
    );
}
export async function deleteUser(formData: FormData) {
  const id = Number(formData.get("id"));

  db.prepare(`
    DELETE FROM users
    WHERE id = ?
  `).run(id);

  revalidatePath("/admin/users");
}