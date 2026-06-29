"use server";

import { revalidatePath } from "next/cache";

import db from "@/lib/db";

export async function createReview(formData: FormData) {
  const monitorId = Number(formData.get("monitor_id"));

  db.prepare(`
    INSERT INTO reviews (
      monitor_id,
      pros,
      cons,
      content
    )
    VALUES (?, ?, ?, ?)
  `).run(
    monitorId,
    formData.get("pros"),
    formData.get("cons"),
    formData.get("content")
  );

  revalidatePath(`/admin/reviews?monitor=${monitorId}`);
}

export async function deleteReview(formData: FormData) {
  const id = Number(formData.get("id"));
  const monitorId = Number(formData.get("monitor_id"));

  db.prepare(`
    DELETE FROM reviews
    WHERE id = ?
  `).run(id);

  revalidatePath(`/admin/reviews?monitor=${monitorId}`);
}