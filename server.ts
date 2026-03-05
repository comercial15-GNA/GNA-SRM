import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "gna-srm-secret-key-2024";
const db = new Database("gna_srm.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS suppliers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT CHECK(type IN ('PJ', 'PF')),
    tax_id TEXT UNIQUE,
    name TEXT,
    trade_name TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    phone TEXT,
    mobile TEXT,
    whatsapp TEXT,
    email TEXT UNIQUE,
    website TEXT,
    description TEXT,
    status TEXT DEFAULT 'pending',
    rating REAL DEFAULT 0,
    aceite_lgpd BOOLEAN,
    data_aceite_lgpd DATETIME,
    ip_usuario TEXT
  );

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT CHECK(role IN ('admin', 'buyer', 'commercial', 'supplier')),
    supplier_id INTEGER,
    FOREIGN KEY(supplier_id) REFERENCES suppliers(id)
  );

  CREATE TABLE IF NOT EXISTS taxonomy (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    parent_id INTEGER,
    name TEXT,
    FOREIGN KEY(parent_id) REFERENCES taxonomy(id)
  );

  CREATE TABLE IF NOT EXISTS supplier_categories (
    supplier_id INTEGER,
    category_id INTEGER,
    PRIMARY KEY(supplier_id, category_id),
    FOREIGN KEY(supplier_id) REFERENCES suppliers(id),
    FOREIGN KEY(category_id) REFERENCES taxonomy(id)
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    supplier_id INTEGER,
    category_id INTEGER,
    name TEXT,
    description TEXT,
    brand TEXT,
    model TEXT,
    price REAL,
    lead_time INTEGER,
    documentation_url TEXT,
    is_promo BOOLEAN DEFAULT 0,
    promo_price REAL,
    promo_valid_until DATETIME,
    FOREIGN KEY(supplier_id) REFERENCES suppliers(id),
    FOREIGN KEY(category_id) REFERENCES taxonomy(id)
  );

  CREATE TABLE IF NOT EXISTS demands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    creator_id INTEGER,
    title TEXT,
    description TEXT,
    category_id INTEGER,
    urgency TEXT,
    response_deadline DATETIME,
    quantity INTEGER,
    delivery_location TEXT,
    status TEXT DEFAULT 'open',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(creator_id) REFERENCES users(id),
    FOREIGN KEY(category_id) REFERENCES taxonomy(id)
  );

  CREATE TABLE IF NOT EXISTS proposals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    demand_id INTEGER,
    supplier_id INTEGER,
    price REAL,
    lead_time INTEGER,
    shipping_cost REAL,
    commercial_terms TEXT,
    status TEXT DEFAULT 'submitted',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(demand_id) REFERENCES demands(id),
    FOREIGN KEY(supplier_id) REFERENCES suppliers(id)
  );

  CREATE TABLE IF NOT EXISTS evaluations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    proposal_id INTEGER,
    supplier_id INTEGER,
    rating INTEGER,
    quality INTEGER,
    delivery INTEGER,
    communication INTEGER,
    cost_benefit INTEGER,
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(proposal_id) REFERENCES proposals(id),
    FOREIGN KEY(supplier_id) REFERENCES suppliers(id)
  );
`);

// Seed Taxonomy if empty
const taxonomyCount = db.prepare("SELECT COUNT(*) as count FROM taxonomy").get() as { count: number };
if (taxonomyCount.count === 0) {
  const categories = [
    { name: "Equipamentos Industriais", children: ["Britadores", "Peças de Desgaste", "Bombas", "Motores"] },
    { name: "Componentes", children: ["Rolamentos", "Vedações", "Componentes Hidráulicos", "Parafusos Industriais"] },
    { name: "Serviços", children: ["Manutenção", "Caldeiraria", "Usinagem", "Fundição"] },
    { name: "Logística", children: ["Transporte Industrial", "Armazenagem"] }
  ];

  categories.forEach(cat => {
    const result = db.prepare("INSERT INTO taxonomy (name) VALUES (?)").run(cat.name);
    const parentId = result.lastInsertRowid;
    cat.children.forEach(child => {
      db.prepare("INSERT INTO taxonomy (parent_id, name) VALUES (?, ?)").run(parentId, child);
    });
  });
}

// Seed Admin if empty
const adminCount = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'admin'").get() as { count: number };
if (adminCount.count === 0) {
  const hashedPassword = bcrypt.hashSync("admin123", 10);
  db.prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)").run("admin@gna.com", hashedPassword, "admin");
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  // --- API Routes ---

  // Auth
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, supplier_id: user.supplier_id }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, role: user.role, supplier_id: user.supplier_id } });
  });

  // Supplier Registration
  app.post("/api/suppliers/register", (req, res) => {
    const { supplier, user } = req.body;
    try {
      const insertSupplier = db.prepare(`
        INSERT INTO suppliers (
          type, tax_id, name, trade_name, address, city, state, country, 
          phone, mobile, whatsapp, email, website, description, 
          aceite_lgpd, data_aceite_lgpd, ip_usuario
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const result = insertSupplier.run(
        supplier.type, supplier.tax_id, supplier.name, supplier.trade_name,
        supplier.address, supplier.city, supplier.state, supplier.country,
        supplier.phone, supplier.mobile, supplier.whatsapp, supplier.email,
        supplier.website, supplier.description,
        1, new Date().toISOString(), req.ip
      );

      const supplierId = result.lastInsertRowid;
      const hashedPassword = bcrypt.hashSync(user.password, 10);
      db.prepare("INSERT INTO users (email, password, role, supplier_id) VALUES (?, ?, ?, ?)")
        .run(user.email, hashedPassword, "supplier", supplierId);

      res.status(201).json({ message: "Fornecedor cadastrado com sucesso" });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Taxonomy
  app.get("/api/taxonomy", (req, res) => {
    const items = db.prepare("SELECT * FROM taxonomy").all();
    res.json(items);
  });

  // Suppliers
  app.get("/api/suppliers", authenticateToken, (req, res) => {
    const suppliers = db.prepare("SELECT * FROM suppliers").all();
    res.json(suppliers);
  });

  app.get("/api/suppliers/:id", authenticateToken, (req, res) => {
    const supplier = db.prepare("SELECT * FROM suppliers WHERE id = ?").get(req.params.id);
    const categories = db.prepare(`
      SELECT t.* FROM taxonomy t 
      JOIN supplier_categories sc ON t.id = sc.category_id 
      WHERE sc.supplier_id = ?
    `).all(req.params.id);
    res.json({ ...supplier, categories });
  });

  // Demands
  app.post("/api/demands", authenticateToken, (req: any, res) => {
    const { title, description, category_id, urgency, response_deadline, quantity, delivery_location } = req.body;
    const result = db.prepare(`
      INSERT INTO demands (creator_id, title, description, category_id, urgency, response_deadline, quantity, delivery_location)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(req.user.id, title, description, category_id, urgency, response_deadline, quantity, delivery_location);
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.get("/api/demands", authenticateToken, (req: any, res) => {
    let demands;
    if (req.user.role === 'supplier') {
      // Show demands matching supplier categories
      demands = db.prepare(`
        SELECT d.*, t.name as category_name FROM demands d
        JOIN taxonomy t ON d.category_id = t.id
        WHERE d.category_id IN (SELECT category_id FROM supplier_categories WHERE supplier_id = ?)
        ORDER BY d.created_at DESC
      `).all(req.user.supplier_id);
    } else {
      demands = db.prepare(`
        SELECT d.*, t.name as category_name FROM demands d
        JOIN taxonomy t ON d.category_id = t.id
        ORDER BY d.created_at DESC
      `).all();
    }
    res.json(demands);
  });

  // Proposals
  app.post("/api/proposals", authenticateToken, (req: any, res) => {
    const { demand_id, price, lead_time, shipping_cost, commercial_terms } = req.body;
    const result = db.prepare(`
      INSERT INTO proposals (demand_id, supplier_id, price, lead_time, shipping_cost, commercial_terms)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(demand_id, req.user.supplier_id, price, lead_time, shipping_cost, commercial_terms);
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.get("/api/demands/:id/proposals", authenticateToken, (req, res) => {
    const proposals = db.prepare(`
      SELECT p.*, s.trade_name as supplier_name, s.rating as supplier_rating 
      FROM proposals p
      JOIN suppliers s ON p.supplier_id = s.id
      WHERE p.demand_id = ?
    `).all(req.params.id);
    res.json(proposals);
  });

  // Matching
  app.get("/api/demands/:id/matching", authenticateToken, (req, res) => {
    const demand = db.prepare("SELECT * FROM demands WHERE id = ?").get(req.params.id) as any;
    if (!demand) return res.status(404).json({ message: "Demanda não encontrada" });

    const suppliers = db.prepare(`
      SELECT s.* FROM suppliers s
      JOIN supplier_categories sc ON s.id = sc.supplier_id
      WHERE sc.category_id = ? AND s.status = 'approved'
    `).all(demand.category_id);
    res.json(suppliers);
  });

  // Evaluations
  app.post("/api/evaluations", authenticateToken, (req, res) => {
    const { proposal_id, supplier_id, rating, quality, delivery, communication, cost_benefit, comment } = req.body;
    db.prepare(`
      INSERT INTO evaluations (proposal_id, supplier_id, rating, quality, delivery, communication, cost_benefit, comment)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(proposal_id, supplier_id, rating, quality, delivery, communication, cost_benefit, comment);

    // Update supplier average rating
    const avg = db.prepare("SELECT AVG(rating) as avg FROM evaluations WHERE supplier_id = ?").get(supplier_id) as any;
    db.prepare("UPDATE suppliers SET rating = ? WHERE id = ?").run(avg.avg, supplier_id);

    res.status(201).json({ message: "Avaliação registrada" });
  });

  // Taxonomy Management
  app.post("/api/taxonomy", authenticateToken, (req, res) => {
    const { name, parent_id } = req.body;
    const result = db.prepare("INSERT INTO taxonomy (name, parent_id) VALUES (?, ?)").run(name, parent_id);
    res.status(201).json({ id: result.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
