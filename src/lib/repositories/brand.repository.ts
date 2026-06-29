import db from "@/lib/db";
import type { Brand } from "@/types/database";

export function getAllBrands(): Brand[] {
  return db.prepare("SELECT * FROM brands ORDER BY name ASC").all() as Brand[];
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return db
    .prepare("SELECT * FROM brands WHERE slug = ?")
    .get(slug) as Brand | undefined;
}
export function getBrands(): Brand[] {
  return db
    .prepare(`
      SELECT *
      FROM brands
      ORDER BY name
    `)
    .all() as Brand[];
}