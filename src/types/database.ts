export type UserRole = "admin" | "editor";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  created_at: string;
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  created_at: string;
}

export interface Monitor {
  id: number;
  brand_id: number;

  name: string;
  slug: string;
  description: string | null;

  panel: string | null;
  size: number | null;
  resolution: string | null;
  refresh_rate: number | null;
  response_time: number | null;

  price: number | null;
  affiliate_url: string | null;

  score: number;

  image: string | null;

  created_at: string;
}

export interface Review {
  id: number;
  monitor_id: number;

  pros: string | null;
  cons: string | null;

  content: string;

  created_at: string;
}

export interface MonitorWithBrand extends Monitor {
  brand_name: string;
}