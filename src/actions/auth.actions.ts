"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

import db from "@/lib/db";
import { UserRole } from "@/types/database";
import { getUserByEmail } from "@/lib/repositories/user.repository";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";


type CurrentUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
};

export async function login(
  email: string,
  password: string
) {
  const user = getUserByEmail(email);

  if (!user) {
    throw new Error("Credenciales incorrectas");
  }

  const valid = await bcrypt.compare(
    password,
    user.password
  );

  if (!valid) {
    throw new Error("Credenciales incorrectas");
  }

  const cookieStore = await cookies();

  cookieStore.set("session", String(user.id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function logout() {
  const cookieStore = await cookies();

  cookieStore.delete("session");

  revalidatePath("/", "layout");

  redirect("/login");

}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const cookieStore = await cookies();

  const session = cookieStore.get("session")?.value;

  if (!session) {
    return null;
  }

  const user = db
    .prepare(
      `
      SELECT
        id,
        name,
        email,
        role
      FROM users
      WHERE id = ?
      `
    )
    .get(Number(session)) as CurrentUser | undefined;

  return user ?? null;
}

