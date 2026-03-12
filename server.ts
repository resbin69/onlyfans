import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('fans.db');

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS brands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    logo TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS fans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand_id INTEGER,
    type TEXT CHECK(type IN ('ceiling', 'table', 'wall')) DEFAULT 'ceiling',
    price INTEGER,
    airflow INTEGER, -- CMM
    power INTEGER, -- Watts
    blade_size INTEGER, -- mm
    motor_type TEXT, -- BLDC, Induction
    rating REAL DEFAULT 0,
    description TEXT,
    image_url TEXT,
    amazon_link TEXT,
    flipkart_link TEXT,
    pros TEXT, -- JSON string
    cons TEXT, -- JSON string
    FOREIGN KEY (brand_id) REFERENCES brands(id)
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fan_id INTEGER,
    user_name TEXT NOT NULL,
    rating INTEGER,
    comment TEXT,
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (fan_id) REFERENCES fans(id)
  );
`);

// Seed initial data if empty
const brandCount = db.prepare('SELECT count(*) as count FROM brands').get() as { count: number };
if (brandCount.count === 0) {
  const insertBrand = db.prepare('INSERT INTO brands (name, logo, description) VALUES (?, ?, ?)');
  insertBrand.run('Havells', 'https://logo.clearbit.com/havells.com', 'A leading Fast Moving Electrical Goods (FMEG) Company and a major power distribution equipment manufacturer with a strong global presence.');
  insertBrand.run('Orient Electric', 'https://logo.clearbit.com/orientelectric.com', 'Part of the diversified CK Birla Group, Orient Electric is a trusted name in the Indian electrical industry, known for its innovative fans and lighting solutions.');
  insertBrand.run('Crompton', 'https://logo.clearbit.com/crompton.co.in', 'With a legacy of over 75 years, Crompton Greaves Consumer Electricals Ltd is one of Indias leading consumer companies with a strong presence in fans, lighting, and pumps.');
  insertBrand.run('Usha', 'https://logo.clearbit.com/usha.com', 'Usha International is one of Indias leading consumer durable companies, known for its high-quality fans, sewing machines, and kitchen appliances.');
  insertBrand.run('Atomberg', 'https://logo.clearbit.com/atomberg.com', 'A pioneer in BLDC motor technology in India, Atomberg is dedicated to creating energy-efficient and smart home appliances that redefine comfort.');
  insertBrand.run('Bajaj Electricals', 'https://www.google.com/s2/favicons?domain=bajajelectricals.com&sz=128', 'Bajaj Electricals Limited is a globally renowned Indian consumer electrical equipment manufacturing company based in Mumbai, India.');
  insertBrand.run('Luminous', 'https://www.google.com/s2/favicons?domain=luminousindia.com&sz=128', 'Luminous Power Technologies is a powerful and trustworthy brand with a wide range of innovative products in the power backup, home electrical, and residential solar space.');
  insertBrand.run('Polar', 'https://www.google.com/s2/favicons?domain=polar-india.com&sz=128', 'Polar is a well-established brand in the Indian fan market, known for its durable and affordable cooling solutions for every home.');
  insertBrand.run('Polycab', 'https://www.google.com/s2/favicons?domain=polycab.com&sz=128', 'Polycab India Limited is Indias leading manufacturer of cables and wires and a fast-growing player in the FMEG segment with a wide range of fans and lighting.');
  insertBrand.run('V-Guard', 'https://www.google.com/s2/favicons?domain=vguard.in&sz=128', 'V-Guard Industries Ltd is a major electrical appliances manufacturer in India, known for its reliable stabilizers, fans, and water heaters.');

  const insertFan = db.prepare(`
    INSERT INTO fans (name, brand_id, type, price, airflow, power, blade_size, motor_type, rating, description, image_url, amazon_link, flipkart_link, pros, cons)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertFan.run(
    'Atomberg Renesa', 5, 'ceiling', 3690, 235, 28, 1200, 'BLDC', 4.6,
    'Energy efficient BLDC motor fan with remote control and LED speed indicators. Super silent and saves up to 65% on electricity bills.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Atomberg-Renesa-Ceiling-Remote-Control/dp/B07P7R8Y5V',
    'https://www.flipkart.com/atomberg-renesa-1200-mm-3-blade-ceiling-fan/p/itm684988770281c',
    JSON.stringify(['Super energy efficient', 'Remote control included', 'Silent operation']),
    JSON.stringify(['Remote is required', 'Higher initial cost'])
  );

  insertFan.run(
    'Crompton Energion Nucleoid', 3, 'ceiling', 3499, 220, 30, 1200, 'BLDC', 4.5,
    'Smart BLDC fan with 6-speed indicators, timer, and sweep & mop mode indicators. Offers superior air delivery with minimal power consumption.',
    'https://m.media-amazon.com/images/I/51Gv99Xm9+L._SL1500_.jpg',
    'https://www.amazon.in/dp/B0DCF8X1ST?th=1',
    'https://www.flipkart.com/product/p/itme?pid=FANH47GPFDCNGU6W',
    JSON.stringify(['Active BLDC technology', 'Multifunctional remote', '4-year warranty']),
    JSON.stringify(['Modern design might not suit all interiors', 'Higher price point'])
  );

  insertFan.run(
    'Orient Aerosense Smart', 2, 'ceiling', 5299, 245, 32, 1200, 'BLDC', 4.8,
    'IoT enabled smart fan with integrated 9W LED underlight. Features 2-way rotation for summer and winter comfort.',
    'https://m.media-amazon.com/images/I/61Xz9f9f9f9._SL1500_.jpg',
    'https://www.amazon.in/dp/B0DCGBN7WZ?th=1',
    'https://www.flipkart.com/product/p/itme?pid=FANH47GPBNS2GPSA',
    JSON.stringify(['IoT & Voice control', 'Integrated LED light', 'Reversible rotation']),
    JSON.stringify(['Premium price', 'Requires stable Wi-Fi for smart features'])
  );

  insertFan.run(
    'Bajaj Frore', 6, 'ceiling', 1499, 205, 56, 1200, 'Induction', 4.3,
    'Budget-friendly energy efficient fan with rust-free coating for long life. High air delivery and reliable performance.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Bajaj-Frore-1200-Ceiling-Brown/dp/B08H5S6Y6V',
    'https://www.flipkart.com/bajaj-frore-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Very affordable', 'Rust-free coating', 'BEE star rated']),
    JSON.stringify(['Basic design', 'Standard induction motor'])
  );

  insertFan.run(
    'Bajaj Nex Glyde', 6, 'ceiling', 3499, 230, 28, 1200, 'BLDC', 4.5,
    'Advanced BLDC fan from Bajaj with remote control. Consumes significantly less power while providing high speed cooling.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Bajaj-Nex-Glyde-1200mm-BLDC/dp/B08H5S6Y6V',
    'https://www.flipkart.com/bajaj-nex-glyde-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Energy efficient BLDC', 'Remote control', 'Silent operation']),
    JSON.stringify(['Higher price', 'Modern design may not fit all rooms'])
  );

  insertFan.run(
    'Luminous Audie', 7, 'ceiling', 2199, 230, 50, 1200, 'Induction', 4.4,
    'BEE 2-star certified energy efficient fan with high-speed performance. Sleek design suitable for home and office.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Luminous-Audie-1200mm-Ceiling-White/dp/B07P7R8Y5V',
    'https://www.flipkart.com/luminous-audie-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Energy efficient', 'High speed', 'Modern looks']),
    JSON.stringify(['No remote', 'Slightly noisier at top speed'])
  );

  insertFan.run(
    'Luminous New York Manhattan', 7, 'ceiling', 4599, 240, 35, 1200, 'BLDC', 4.7,
    'Premium BLDC fan with a touch of elegance. Inspired by the Manhattan skyline, it offers superior performance and style.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Luminous-New-York-Manhattan-1200mm/dp/B08H5S6Y6V',
    'https://www.flipkart.com/luminous-new-york-manhattan-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Premium designer looks', 'BLDC energy savings', 'Remote control']),
    JSON.stringify(['Expensive', 'Requires careful installation'])
  );

  insertFan.run(
    'Polar Radiant', 8, 'ceiling', 1850, 215, 52, 1200, 'Induction', 4.2,
    'Classic design with 100% copper winded motor for durability. Reliable cooling for bedrooms and living rooms.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Polar-Radiant-1200mm-Ceiling-Blue/dp/B08H5S6Y6V',
    'https://www.flipkart.com/polar-radiant-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Durable copper motor', 'Affordable', 'Steady airflow']),
    JSON.stringify(['Traditional design', 'Standard efficiency'])
  );

  insertFan.run(
    'Polar Megamite', 8, 'ceiling', 1650, 210, 55, 1200, 'Induction', 4.1,
    'High speed fan with a powerful motor for quick cooling. Simple and effective for everyday use.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Polar-Megamite-1200mm-Ceiling-Brown/dp/B08H5S6Y6V',
    'https://www.flipkart.com/polar-megamite-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['High speed', 'Very affordable', 'Simple maintenance']),
    JSON.stringify(['Basic looks', 'Higher power consumption'])
  );

  insertFan.run(
    'Polycab Wizzy Neo', 9, 'ceiling', 3299, 225, 28, 1200, 'BLDC', 4.5,
    '5-star rated BLDC fan with remote control. Features sleep and breeze modes for enhanced comfort.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Polycab-Wizzy-Neo-1200mm-BLDC/dp/B08H5S6Y6V',
    'https://www.flipkart.com/polycab-wizzy-neo-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['High energy savings', 'Remote with smart modes', 'Silent operation']),
    JSON.stringify(['Premium price', 'Installation requires care'])
  );

  insertFan.run(
    'Polycab Silencio Cruiser', 9, 'ceiling', 4899, 235, 30, 1200, 'BLDC', 4.6,
    'Ultra-silent BLDC fan with aerodynamic blades. Designed for maximum comfort and minimum noise.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Polycab-Silencio-Cruiser-1200mm-BLDC/dp/B08H5S6Y6V',
    'https://www.flipkart.com/polycab-silencio-cruiser-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Whisper quiet', '5-star energy efficiency', 'Premium finish']),
    JSON.stringify(['High initial cost', 'Remote control only'])
  );

  insertFan.run(
    'V-Guard Windle Deco', 10, 'ceiling', 2499, 230, 52, 1200, 'Induction', 4.3,
    'Decorative ceiling fan with exquisite detailing and high speed performance. Powder-coated glossy finish for long-lasting charm.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/V-Guard-Windle-Deco-1200mm-Blue/dp/B08H5S6Y6V',
    'https://www.flipkart.com/v-guard-windle-deco-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Beautiful design', 'High speed', 'Durable finish']),
    JSON.stringify(['Standard induction motor', 'No remote'])
  );

  insertFan.run(
    'V-Guard Insight-G Premium', 10, 'ceiling', 3899, 240, 32, 1200, 'BLDC', 4.6,
    'Premium BLDC fan with 5-star energy rating. Offers 6 speed settings and a convenient remote control.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/V-Guard-Insight-G-Premium-1200mm-BLDC/dp/B08H5S6Y6V',
    'https://www.flipkart.com/v-guard-insight-g-premium-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Energy efficient BLDC', '6 speed settings', 'Premium build']),
    JSON.stringify(['Higher price', 'Modern aesthetics'])
  );

  insertFan.run(
    'Crompton Silent Pro Fluido Wave', 3, 'ceiling', 4299, 230, 35, 1200, 'Induction', 4.6,
    'Aerodynamic design with lightweight ABS body. Operates in near silence while delivering powerful airflow.',
    'https://m.media-amazon.com/images/I/51Gv99Xm9+L._SL1500_.jpg',
    'https://www.amazon.in/dp/B0DCFGDRYX?th=1',
    'https://www.flipkart.com/product/p/itme?pid=FANH47GSW9X4PN86',
    JSON.stringify(['2X Silent operation', 'Anti-dust design', 'Anti-rust ABS body']),
    JSON.stringify(['Induction motor uses more power than BLDC', 'No smart features'])
  );

  insertFan.run(
    'Havells Stealth Air', 1, 'ceiling', 4850, 280, 74, 1250, 'Induction', 4.7,
    'Premium silent fan with exotic rich looks and aerodynamic blades for superior air delivery and noise reduction.',
    'https://m.media-amazon.com/images/I/61e6v7+1pSL._SL1500_.jpg',
    'https://www.amazon.in/Havells-Stealth-1250mm-Ceiling-Silver/dp/B01M0S9X6E',
    'https://www.flipkart.com/havells-stealth-air-1250-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Extremely silent', 'Powerful air delivery', 'Premium finish']),
    JSON.stringify(['High power consumption', 'Expensive'])
  );

  insertFan.run(
    'Orient Electric Ecogale', 2, 'ceiling', 2999, 215, 32, 1200, 'BLDC', 4.2,
    'Affordable BLDC fan with simple design and reliable performance. Saves significant energy compared to induction fans.',
    'https://m.media-amazon.com/images/I/61Xz9f9f9f9._SL1500_.jpg',
    'https://www.amazon.in/Orient-Electric-Ecogale-1200mm-Ceiling/dp/B08H5S6Y6V',
    'https://www.flipkart.com/orient-electric-ecogale-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Affordable BLDC', 'Energy efficient', 'Stable speed']),
    JSON.stringify(['Basic looks', 'Airflow could be better'])
  );

  insertFan.run(
    'Usha Bloom Daffodil', 4, 'ceiling', 4200, 230, 85, 1250, 'Induction', 4.5,
    'Beautifully designed fan with goodbye dust finish and high air delivery. Inspired by the beauty of flowers.',
    'https://m.media-amazon.com/images/I/71f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Usha-Bloom-Daffodil-1250mm-Ceiling/dp/B07P7R8Y5V',
    'https://www.flipkart.com/usha-bloom-daffodil-1250-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Dust resistant finish', 'Elegant design', 'High air delivery']),
    JSON.stringify(['High power consumption', 'No remote'])
  );

  insertFan.run(
    'Atomberg Efficio+', 5, 'ceiling', 3090, 220, 28, 1200, 'BLDC', 4.5,
    'The original energy efficient BLDC fan from Atomberg. Reliable, silent, and comes with a smart remote.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Atomberg-Efficio-1200mm-Ceiling-Remote/dp/B07P7R8Y5V',
    'https://www.flipkart.com/atomberg-efficio-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Very energy efficient', 'Smart remote', 'Silent']),
    JSON.stringify(['Basic design', 'Remote dependency'])
  );

  insertFan.run(
    'Havells Glaze', 1, 'ceiling', 2799, 230, 74, 1200, 'Induction', 4.1,
    'Elegant induction fan with metallic finish and high speed performance for everyday comfort.',
    'https://m.media-amazon.com/images/I/61f9z+XlZPL._SL1500_.jpg',
    'https://www.amazon.in/Havells-Glaze-1200mm-Ceiling-Fan/dp/B07P7R8Y5V',
    'https://www.flipkart.com/havells-glaze-1200-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Metallic finish', 'High speed', 'Durable motor']),
    JSON.stringify(['Standard power consumption', 'No remote'])
  );

  insertFan.run(
    'Crompton SilentPro Enso', 3, 'ceiling', 5499, 240, 42, 1225, 'BLDC', 4.6,
    'Premium silent BLDC fan with ActivBLDC technology and aerodynamic blades for a peaceful environment.',
    'https://m.media-amazon.com/images/I/51Gv99Xm9+L._SL1500_.jpg',
    'https://www.amazon.in/Crompton-SilentPro-Enso-1225mm-Ceiling/dp/B08H5S6Y6V',
    'https://www.flipkart.com/crompton-silentpro-enso-1225-mm-3-blade-ceiling-fan/p/itmefefefefefefe',
    JSON.stringify(['Extremely silent', 'Energy efficient', 'Modern design']),
    JSON.stringify(['Premium price', 'Large motor housing'])
  );
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/brands', (req, res) => {
    const brands = db.prepare('SELECT * FROM brands').all();
    res.json(brands);
  });

  app.get('/api/brands/:id', (req, res) => {
    const brand = db.prepare('SELECT * FROM brands WHERE id = ?').get(req.params.id);
    if (!brand) return res.status(404).json({ error: 'Brand not found' });
    res.json(brand);
  });

  app.get('/api/fans', (req, res) => {
    const { brand, type, minPrice, maxPrice, motorType, search } = req.query;
    let query = `
      SELECT fans.*, brands.name as brand_name, brands.logo as brand_logo
      FROM fans 
      JOIN brands ON fans.brand_id = brands.id 
      WHERE 1=1
    `;
    const params: any[] = [];

    if (brand) {
      query += ' AND brands.name = ?';
      params.push(brand);
    }
    if (type) {
      query += ' AND fans.type = ?';
      params.push(type);
    }
    if (minPrice) {
      query += ' AND fans.price >= ?';
      params.push(minPrice);
    }
    if (maxPrice) {
      query += ' AND fans.price <= ?';
      params.push(maxPrice);
    }
    if (motorType) {
      query += ' AND fans.motor_type = ?';
      params.push(motorType);
    }
    if (search) {
      query += ' AND (fans.name LIKE ? OR brands.name LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    const fans = db.prepare(query).all(...params);
    res.json(fans);
  });

  app.get('/api/fans/:id', (req, res) => {
    const fan = db.prepare(`
      SELECT fans.*, brands.name as brand_name, brands.logo as brand_logo
      FROM fans 
      JOIN brands ON fans.brand_id = brands.id 
      WHERE fans.id = ?
    `).get(req.params.id);
    
    if (!fan) return res.status(404).json({ error: 'Fan not found' });

    const reviews = db.prepare('SELECT * FROM reviews WHERE fan_id = ? ORDER BY date DESC').all(req.params.id);
    res.json({ ...fan, reviews });
  });

  app.post('/api/reviews', (req, res) => {
    const { fan_id, user_name, rating, comment } = req.body;
    if (!fan_id || !user_name || !rating) return res.status(400).json({ error: 'Missing fields' });

    const info = db.prepare('INSERT INTO reviews (fan_id, user_name, rating, comment) VALUES (?, ?, ?, ?)').run(fan_id, user_name, rating, comment);
    
    // Update fan average rating
    const avgRating = db.prepare('SELECT AVG(rating) as avg FROM reviews WHERE fan_id = ?').get(fan_id) as { avg: number };
    db.prepare('UPDATE fans SET rating = ? WHERE id = ?').run(avgRating.avg, fan_id);

    res.json({ id: info.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
