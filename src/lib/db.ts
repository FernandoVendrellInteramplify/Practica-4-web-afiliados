import Database from "better-sqlite3";
import bcrypt from "bcryptjs";

const db = new Database('affiliate.db');

db.exec(`
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS brands (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS monitors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  brand_id INTEGER NOT NULL,

  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,

  panel TEXT,
  size INTEGER,
  resolution TEXT,
  refresh_rate INTEGER,
  response_time REAL,

  price REAL,
  affiliate_url TEXT,

  score REAL DEFAULT 0,

  image TEXT,

  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (brand_id)
    REFERENCES brands(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  monitor_id INTEGER NOT NULL,

  pros TEXT,
  cons TEXT,

  content TEXT NOT NULL,

  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (monitor_id)
    REFERENCES monitors(id)
    ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_monitors_slug
  ON monitors(slug);

CREATE INDEX IF NOT EXISTS idx_reviews_monitor_id
  ON reviews(monitor_id);

CREATE INDEX IF NOT EXISTS idx_brands_slug
  ON brands(slug);
`);

const adminExists = db
  .prepare(
    `
    SELECT id
    FROM users
    WHERE role = 'admin'
    LIMIT 1
  `
  )
  .get();

if (!adminExists) {
  const password = bcrypt.hashSync("admin123", 12);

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
    "Administrador",
    "admin@example.com",
    password,
    "admin"
  );

  console.log("✅ Usuario administrador creado");
}

// Seed de ejemplo
const brandCount = db.prepare("SELECT COUNT(*) as count FROM brands").get() as {
  count: number;
};

if (brandCount.count === 0) {
    /**
   * BRANDS
   */
  const brands = [
  { name: "ASUS", slug: "asus" },
  { name: "Acer", slug: "acer" },
  { name: "MSI", slug: "msi" },
  { name: "LG", slug:"lg"},
];

  for (const brand of brands) {
    db.prepare(
      `INSERT OR IGNORE INTO brands (name, slug) VALUES (?, ?)`
    ).run(brand.name, brand.slug);
  }

  /**
   * Helper: get brand id
   */
  type BrandRow = {
  id: number;
};

const getBrandId = (slug: string): number | undefined => {
  const row = db
    .prepare(`SELECT id FROM brands WHERE slug = ?`)
    .get(slug) as BrandRow | undefined;

  return row?.id;
};

  /**
   * MONITORS
   */
  const monitors = [
    {
      brand: "acer",
      name: "Acer EK241Y G Full HD 23.8” 100Hz",
      slug: "acer-ek241y-23-8-100hz",
      description:
        "Monitor Full HD ideal para oficina y gaming ligero con buena fluidez.",
      panel: "IPS",
      size: 24,
      resolution: "1920x1080",
      refresh_rate: 100,
      response_time: 1,
      price: 109.99,
      affiliate_url:
        "https://www.amazon.es/dp/B0DM679R7F",
      score: 8.2,
      image:
        "https://m.media-amazon.com/images/I/51CunQurK5L._AC_SX679_.jpg",
    },

    {
      brand: "asus",
      name: "ASUS VG249Q5R 24” Gaming 180Hz",
      slug: "asus-vg249q5r-24-180hz",
      description:
        "Monitor gaming competitivo con alta tasa de refresco y buena respuesta.",
      panel: "IPS",
      size: 24,
      resolution: "1920x1080",
      refresh_rate: 180,
      response_time: 1,
      price: 169.99,
      affiliate_url:
        "https://www.amazon.es/dp/B0F9Z1SS65",
      score: 9.0,
      image:
        "https://m.media-amazon.com/images/I/71xLN7rjXUL._AC_SX679_.jpg",
    },

    {
      brand: "asus",
      name: "ASUS VY249HGR 24” Eye Care 100Hz",
      slug: "asus-vy249hgr-24-100hz",
      description:
        "Monitor versátil con tecnología Eye Care para uso prolongado.",
      panel: "IPS",
      size: 24,
      resolution: "1920x1080",
      refresh_rate: 100,
      response_time: 1,
      price: 139.99,
      affiliate_url:
        "https://www.amazon.es/dp/B0DN6NHW6F",
      score: 8.5,
      image:
        "https://m.media-amazon.com/images/I/81toW8rqP6L._AC_SX679_.jpg",
    },

    {
    brand: "msi",
    name: "MSI G255F 24.5” 180Hz Gaming Monitor",
    slug: "msi-g255f-24-180hz",
    description:
      "Monitor gaming competitivo con alta tasa de refresco y baja latencia ideal para eSports.",
    panel: "IPS",
    size: 24,
    resolution: "1920x1080",
    refresh_rate: 180,
    response_time: 1,
    price: 149.99,
    affiliate_url:
      "https://www.amazon.es/dp/B0CPM45WF7",
    score: 8.9,
    image:
      "https://m.media-amazon.com/images/I/71YYYrdJSAL._AC_SY300_SX300_QL70_ML2_.jpg",
  },
  {
    brand: "lg",
    name: "LG 45GX950A-B - Monitor Gaming Ultragear",
    slug: "lg-45gx95a-b-ultragear",
    description:
      "Monitor QHD equilibrado para gaming y productividad con excelente fluidez.",
    panel: "OLED",
    size: 45,
    resolution: "2560x1440",
    refresh_rate: 165,
    response_time: 0.03,
    price: 1599.00,
    affiliate_url:
      "https://www.amazon.es/dp/B0DZXNRXF6",
    score: 9.1,
    image:
      "https://m.media-amazon.com/images/I/71-5xGS61VL._AC_SX300_SY300_QL70_ML2_.jpg",
  },
  {
    brand: "asus",
    name: "ASUS ROG Strix 27” OLED 240Hz",
    slug: "asus-rog-strix-27-oled-240hz",
    description:
      "Monitor OLED premium para gaming competitivo con colores perfectos y respuesta instantánea.",
    panel: "OLED",
    size: 27,
    resolution: "2560x1440",
    refresh_rate: 240,
    response_time: 0.03,
    price: 899.99,
    affiliate_url:
      "https://www.amazon.es/dp/B09CD3G35R",
    score: 9.8,
    image:
      "https://m.media-amazon.com/images/I/91K2zwGm0qL._AC_SY300_SX300_QL70_ML2_.jpg",
  },
  ];

  for (const m of monitors) {
    const brandId = getBrandId(m.brand);

    db.prepare(
      `
      INSERT OR IGNORE INTO monitors (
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
        score,
        image
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `
    ).run(
      brandId,
      m.name,
      m.slug,
      m.description,
      m.panel,
      m.size,
      m.resolution,
      m.refresh_rate,
      m.response_time,
      m.price,
      m.affiliate_url,
      m.score,
      m.image
    );
  }

  const reviews = [
  // Monitor 1
  {
    monitor_id: 1,
    pros: "Buena calidad de imagen, consumo reducido, precio competitivo.",
    cons: "No incluye altavoces, brillo algo justo en exteriores.",
    content:
      "Es una excelente opción para oficina y uso doméstico. Su panel ofrece buenos colores y una experiencia fluida para trabajar o consumir contenido multimedia.",
  },
  {
    monitor_id: 1,
    pros: "Fácil de montar, buena nitidez, diseño elegante.",
    cons: "Peana con poca regulación.",
    content:
      "Por su precio es difícil encontrar un monitor tan equilibrado. Ideal para estudiantes o usuarios que buscan un equipo fiable sin gastar demasiado.",
  },

  // Monitor 2
  {
    monitor_id: 2,
    pros: "180 Hz muy fluidos, buen tiempo de respuesta, colores vivos.",
    cons: "HDR testimonial, soporte básico.",
    content:
      "Pensado para jugadores competitivos, ofrece una experiencia muy fluida en juegos FPS y MOBA. La relación calidad-precio es excelente.",
  },
  {
    monitor_id: 2,
    pros: "Compatible con Adaptive Sync, excelente para eSports.",
    cons: "Resolución Full HD.",
    content:
      "Su alta frecuencia de actualización marca la diferencia en juegos rápidos. Una compra muy recomendable para presupuestos medios.",
  },

  // Monitor 3
  {
    monitor_id: 3,
    pros: "Modo Eye Care, buena reproducción del color.",
    cons: "No dispone de USB Hub.",
    content:
      "Un monitor muy versátil tanto para teletrabajo como para entretenimiento. Destaca por su comodidad durante largas sesiones.",
  },
  {
    monitor_id: 3,
    pros: "Diseño moderno, panel IPS, buen ángulo de visión.",
    cons: "Base sencilla.",
    content:
      "Ideal para usuarios que priorizan comodidad visual y calidad de imagen frente a prestaciones puramente gaming.",
  },

  // Monitor 4
  {
    monitor_id: 4,
    pros: "180 Hz, respuesta rápida, excelente para shooters.",
    cons: "Brillo mejorable.",
    content:
      "MSI ofrece un monitor gaming muy competitivo, con una experiencia fluida y una latencia muy reducida para jugadores exigentes.",
  },
  {
    monitor_id: 4,
    pros: "Gran relación calidad-precio, colores equilibrados.",
    cons: "Sin funciones avanzadas de HDR.",
    content:
      "Una opción muy recomendable para quien quiera iniciarse en el gaming competitivo sin realizar una gran inversión.",
  },

  // Monitor 5
  {
    monitor_id: 5,
    pros: "Resolución QHD, 165 Hz, excelente calidad de imagen.",
    cons: "Precio superior a un Full HD.",
    content:
      "Combina productividad y gaming gracias a su resolución 2K y elevada frecuencia de actualización. Muy equilibrado.",
  },
  {
    monitor_id: 5,
    pros: "Buen contraste, gran nitidez, compatible con VRR.",
    cons: "HDR mejorable.",
    content:
      "Una de las mejores opciones para quienes buscan un monitor duradero capaz de rendir tanto en juegos como en trabajo diario.",
  },

  // Monitor 6
  {
    monitor_id: 6,
    pros: "Panel OLED espectacular, negros perfectos, 240 Hz.",
    cons: "Precio elevado.",
    content:
      "Uno de los mejores monitores gaming del mercado. Su panel OLED ofrece una calidad de imagen sobresaliente y una respuesta prácticamente instantánea.",
  },
  {
    monitor_id: 6,
    pros: "Colores increíbles, excelente HDR, diseño premium.",
    cons: "Requiere una GPU potente para aprovecharlo.",
    content:
      "Si buscas la máxima calidad para jugar o disfrutar de contenido multimedia, este modelo se sitúa entre las mejores opciones disponibles actualmente.",
  },
];

const insertReview = db.prepare(`
  INSERT INTO reviews (
    monitor_id,
    pros,
    cons,
    content
  )
  VALUES (?, ?, ?, ?)
`);

for (const review of reviews) {
  insertReview.run(
    review.monitor_id,
    review.pros,
    review.cons,
    review.content
  );
}
  }

export default db;