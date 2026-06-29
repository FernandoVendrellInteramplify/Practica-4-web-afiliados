"use server";

import { revalidatePath } from "next/cache";
import db from "@/lib/db";

export async function createMonitor(
  formData: FormData
) {
  db.prepare(
    `
    INSERT INTO monitors (
      brand_id,
      name,
      slug,
      description,
      panel,
      size,
      resolution,
      refresh_rate,
      response_time,
      price,
      affiliate_url,
      score
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `
  ).run(
    Number(formData.get("brand_id")),
    formData.get("name"),
    formData.get("slug"),
    formData.get("description"),
    formData.get("panel"),
    Number(formData.get("size")),
    formData.get("resolution"),
    Number(formData.get("refresh_rate")),
    Number(formData.get("response_time")),
    Number(formData.get("price")),
    formData.get("affiliate_url"),
    Number(formData.get("score"))
  );

  revalidatePath("/admin/monitors");}

export async function deleteMonitor(formData: FormData) {
  const id = Number(formData.get("id"));

  db.prepare(`
    DELETE FROM monitors WHERE id = ?
  `).run(id);

  revalidatePath("/admin/monitors");
}