"use server";

import db from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createBrand(formData: FormData) {
  const name = formData.get("name");
  const slug = formData.get("slug");

  if (typeof name !== "string" || typeof slug !== "string") return;

  db.prepare(`
    INSERT INTO brands (name, slug)
    VALUES (?, ?)
  `).run(name, slug);

  revalidatePath("/admin/brands");
}

export async function deleteBrand(formData: FormData) {
  const id = Number(formData.get("id"));

  db.prepare(`
    DELETE FROM brands WHERE id = ?
  `).run(id);

  revalidatePath("/admin/brands");
}