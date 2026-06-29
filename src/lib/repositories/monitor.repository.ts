import db from "@/lib/db";
import type { Monitor, Review} from "@/types/database";
import { MonitorWithBrand } from "@/types/database";

export function getAllMonitors(): Monitor[] {
  return db
    .prepare(
      `
      SELECT *
      FROM monitors
      ORDER BY created_at DESC
    `
    )
    .all() as Monitor[];
}

export function getFeaturedMonitors(): MonitorWithBrand[] {
  return db
    .prepare(`
      SELECT
        m.*,
        b.name AS brand_name
      FROM monitors m
      INNER JOIN brands b
        ON b.id = m.brand_id
      ORDER BY m.score DESC
      LIMIT 12
    `)
    .all() as MonitorWithBrand[];
}


export function getMonitorBySlug(
  slug: string
): MonitorWithBrand | undefined {
  return db
    .prepare(`
      SELECT
        m.*,
        b.name AS brand_name
      FROM monitors m
      INNER JOIN brands b
        ON b.id = m.brand_id
      WHERE m.slug = ?
      LIMIT 1
    `)
    .get(slug) as MonitorWithBrand | undefined;
}

type MonitorFilters = {
  brand?: string;
  panel?: string;
  size?: string;
  sort?: string;
  refresh_rate?: string;
};

export function getMonitors(
  filters: MonitorFilters
): MonitorWithBrand[] {
  let sql = `
    SELECT
      m.*,
      b.name AS brand_name
    FROM monitors m
    INNER JOIN brands b
      ON b.id = m.brand_id
    WHERE 1 = 1
  `;

  const params: unknown[] = [];

  if (filters.brand) {
    sql += " AND b.slug = ?";
    params.push(filters.brand);
  }

  if (filters.panel) {
    sql += " AND m.panel = ?";
    params.push(filters.panel);
  }

  if (filters.size) {
    sql += " AND m.size = ?";
    params.push(Number(filters.size));
  }

  if (filters.refresh_rate) {
    sql +="AND m.refresh_rate = ?"
  params.push(Number(filters.refresh_rate));
  }
  

  switch (filters.sort) {
    case "price_asc":
      sql += " ORDER BY m.price ASC";
      break;

    case "price_desc":
      sql += " ORDER BY m.price DESC";
      break;

    default:
      sql += " ORDER BY m.score DESC";
  }

  return db
    .prepare(sql)
    .all(...params) as MonitorWithBrand[];
}

export function getAvailablePanels(): string[] {
  const rows = db
    .prepare(`
      SELECT DISTINCT panel
      FROM monitors
      WHERE panel IS NOT NULL
      ORDER BY panel
    `)
    .all() as { panel: string }[];

  return rows.map((row) => row.panel);
}

export function getAvailableSizes(): number[] {
  const rows = db
    .prepare(`
      SELECT DISTINCT size
      FROM monitors
      WHERE size IS NOT NULL
      ORDER BY size
    `)
    .all() as { size: number }[];

  return rows.map((row) => row.size);
}

export function getAvailableRefreshRates(): number[] {
  const rows = db
    .prepare(`
      SELECT DISTINCT refresh_rate
      FROM monitors
      WHERE refresh_rate IS NOT NULL
      ORDER BY refresh_rate
    `)
    .all() as { refresh_rate: number }[];

  return rows.map((row) => row.refresh_rate);
}
export type ReviewWithMonitor = {
  id: number;
  content: string;
  pros: string | null;
  cons: string | null;
  created_at: string;

  monitor_name: string;
  monitor_slug: string;
  monitor_image: string | null;
  brand_name: string;
};

export function getAllReviews(): ReviewWithMonitor[] {
  return db.prepare(`
    SELECT
      r.id,
      r.content,
      r.pros,
      r.cons,
      r.created_at,

      m.name AS monitor_name,
      m.slug AS monitor_slug,
      m.image AS monitor_image,

      b.name AS brand_name

    FROM reviews r
    JOIN monitors m
      ON r.monitor_id = m.id
    JOIN brands b
      ON m.brand_id = b.id

    ORDER BY r.created_at DESC
  `).all() as ReviewWithMonitor[];
}
export function getReviewsByMonitor(
  monitorId: number
): Review[] {
  return db.prepare(`
    SELECT *
    FROM reviews
    WHERE monitor_id = ?
    ORDER BY created_at DESC
  `).all(monitorId) as Review[];
}
export function getReviewsByMonitorId(monitorId: number) {
  return db
    .prepare(
      `
      SELECT *
      FROM reviews
      WHERE monitor_id = ?
      ORDER BY created_at DESC
      `
    )
    .all(monitorId) as Review[];
}