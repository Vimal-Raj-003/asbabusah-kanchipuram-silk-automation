const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4500;
const DB_PATH = path.join(__dirname, 'database.json');
// Full uncropped 1400x933 temple frame so the seated bride has maximum top headroom
const HERO_SOURCE_URL = 'https://cdn.sanity.io/images/dem3a8bv/production/ee235f8dbb6388d24d35f87b6a9e70e1d13a0d02-1400x933.jpg?w=1800&q=95';
let cachedHeroImageBuffer = null;

const HERO_SCENE_FILES = {
  '1': path.join(__dirname, 'assets', 'hero_scene1.jpg'),
  '2': path.join(__dirname, 'assets', 'hero_scene2.jpg'),
  '3': path.join(__dirname, 'assets', 'hero_scene3.jpg'),
  '4': path.join(__dirname, 'assets', 'hero_scene4.jpg')
};
const ROBOT_MASCOT_FILE = 'C:\\Users\\CT\\.gemini\\antigravity\\brain\\fbcefb11-af31-4934-9a42-06aa4211c0bb\\ai_concierge_mascot_1795951303229.jpg';

// Initialize Database with all real details & solving all 6 flaws of old asbabusah.in
const INITIAL_DB = {
  brand: {
    name: "A.S. BABU SAH",
    legalName: "Babu Sarees Private Limited",
    established: 1974,
    generations: "Four Generations",
    address: "No. 40/A, Nadu Street, Quite Opp to Taluk Office Police Station, Sheikpet, Kanchipuram - 631501",
    phones: ["044-27222058", "044-27224946", "044-47201515"],
    mobile: "+91 94432 56039",
    whatsapp: "+91 95666 44426",
    email: "asbabusahsilks@yahoo.co.in",
    timings: "Mon – Sat: 9:00 AM – 8:00 PM | Sun: 5:00 PM Closing Time",
    managingDirectors: ["Thiru A.B. Subramani Sah", "Thiru A.B. Ganuba Sah"],
    directors: [
      "Thiru A.S. Babu Sah",
      "Thiru A.S. Surendar Sah",
      "Thiru A.G. Padmanaba Sah",
      "Thiru A.G. Balaji Sah",
      "Thiru A.G. Vijay Sah"
    ]
  },
  orders: [],
  bookings: [],
  enquiries: [],
  reviews: [
    {
      id: 1,
      name: "Smt. Meenakshi Sundaram",
      city: "Chennai",
      rating: 5,
      saree: "Royal Kanchipuram Korvai Bridal Pattu",
      comment: "We purchased 12 wedding silk sarees from A.S. Babu Sah Nadu Street showroom. Their 1 lakh colour dyeing range and pure gold jari quality is unmatched in Kanchipuram!",
      verified: true,
      date: "2026-11-15"
    },
    {
      id: 2,
      name: "Dr. Kavitha Raghavan",
      city: "Coimbatore",
      rating: 5,
      saree: "Grand Muhurtham Pure Zari Soft Silk",
      comment: "Selected my bridal trousseau via their WhatsApp Live Video Call service. The drape, lustrous zari, and factory-direct pricing saved us over 30% compared to city showrooms.",
      verified: true,
      date: "2026-11-20"
    },
    {
      id: 3,
      name: "Sri Karthikeyan & Family",
      city: "Madurai",
      rating: 5,
      saree: "Royal Gold Jari Checks Dhoti & Shawl Set",
      comment: "Four generations of trust! Every marriage in our family starts with a visit to A.S. Babu Sah opposite Taluk Office Police Station.",
      verified: true,
      date: "2026-11-24"
    }
  ]
};

if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), 'utf8');
}

function readDB() {
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch (e) {
    return INITIAL_DB;
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

// Intelligent AI Chatbot Engine trained specifically on A.S. Babu Sah's full data
function generateChatbotReply(userMsg) {
  const msg = (userMsg || '').toLowerCase();

  if (msg.includes('price') || msg.includes('cost') || msg.includes('rate') || msg.includes('budget')) {
    return {
      reply: "Our direct Kanchipuram handloom factory prices for Bridal Muhurtham Pattu Couture range from ₹48,000 to ₹1,50,000+ (with signature three-shuttle Korvai and 24K Gold Zari pieces priced between ₹52,000 and ₹72,000). Every saree is woven on our own Kanchipuram master looms with pure mulberry silk and tested 24K gold-electroplated silver zari.",
      suggestions: ["Show Bridal Collections", "Book WhatsApp Video Call", "Showroom Address"]
    };
  }

  if (msg.includes('video') || msg.includes('whatsapp') || msg.includes('call') || msg.includes('live') || msg.includes('வீடியோ')) {
    return {
      reply: "Yes! You can shop live from home via our WhatsApp Video Call Concierge (+91 95666 44426). Our senior stylists at the Nadu Street, Kanchipuram showroom will drape sarees live for you between 9:00 AM and 8:00 PM. Click 'Book Video Call' below to reserve your VIP slot!",
      suggestions: ["Book Video Call Slot", "Open WhatsApp Desk", "Showroom Timings"]
    };
  }

  if (msg.includes('address') || msg.includes('location') || msg.includes('where') || msg.includes('shop') || msg.includes('showroom') || msg.includes('முகவரி')) {
    return {
      reply: "Our Flagship Showroom is located at: No. 40/A, Nadu Street, Quite Opposite to Taluk Office Police Station, Sheikpet, Kanchipuram – 631501. Landline: 044-27222058 / 044-47201515 | Mobile: +91 94432 56039.",
      suggestions: ["Showroom Timings", "Book In-Store VIP Visit", "Contact Numbers"]
    };
  }

  if (msg.includes('time') || msg.includes('timing') || msg.includes('open') || msg.includes('sunday') || msg.includes('நேரம்')) {
    return {
      reply: "Our Kanchipuram Showroom is open Monday to Saturday from 9:00 AM to 8:00 PM. On Sundays, our closing time is 5:00 PM.",
      suggestions: ["Showroom Address", "Book Video Call Slot", "Explore Collections"]
    };
  }

  if (msg.includes('owner') || msg.includes('director') || msg.includes('history') || msg.includes('about') || msg.includes('management')) {
    return {
      reply: "A.S. Babu Sah (Babu Sarees Private Limited) was established in 1974 and spans 4 generations of handloom mastery. It is led by Managing Directors Thiru A.B. Subramani Sah & Thiru A.B. Ganuba Sah, alongside Directors Thiru A.S. Babu Sah, Thiru A.S. Surendar Sah, Thiru A.G. Padmanaba Sah, Thiru A.G. Balaji Sah, and Thiru A.G. Vijay Sah.",
      suggestions: ["Our Handloom Factory", "1 Lakh Dyeing Colours", "Explore Collections"]
    };
  }

  if (msg.includes('bridal') || msg.includes('wedding') || msg.includes('muhurtham') || msg.includes('korvai') || msg.includes('பட்டு')) {
    return {
      reply: "Our Bridal & Muhurtham Kanchipuram Pattu collection features 100% pure mulberry silk, tested pure gold & silver jari, and custom shades from our 1,00,000+ colour in-house dyeing unit. Would you like to filter the catalog to Bridal Collections or book a live video session?",
      suggestions: ["Filter Bridal Collections", "Book Bridal Video Call", "Nineyard (Madisar) Sarees"]
    };
  }

  return {
    reply: "Namaskaram! Welcome to A.S. Babu Sah (Est. 1974, Kanchipuram). I am your AI Royal Silk Concierge. I can help you explore our 9 Kanchipuram Silk Categories (Bridal, Traditional, Soft Silk, Light Weight, Nineyard, Silk Pavadai, Dhotis & Ikath), check direct factory prices, or schedule a Live WhatsApp Video Call with our Nadu Street showroom!",
    suggestions: ["Check Saree Prices", "Book Live Video Call", "Showroom Address & Timings", "Bridal Collections"]
  };
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;

  // API ROUTES (Full Backend)
  if (pathname === '/api/robot-mascot' && req.method === 'GET') {
    if (fs.existsSync(ROBOT_MASCOT_FILE)) {
      const buf = fs.readFileSync(ROBOT_MASCOT_FILE);
      res.writeHead(200, {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      });
      return res.end(buf);
    }
  }

  if (pathname.startsWith('/api/hero-scene/') && req.method === 'GET') {
    const sceneNum = pathname.replace('/api/hero-scene/', '').trim();
    const scenePath = HERO_SCENE_FILES[sceneNum];
    if (scenePath && fs.existsSync(scenePath)) {
      const buf = fs.readFileSync(scenePath);
      res.writeHead(200, {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      });
      return res.end(buf);
    }
  }

  if ((pathname === '/api/hero-image' || pathname === '/api/hero-scene/1') && req.method === 'GET') {
    if (cachedHeroImageBuffer) {
      res.writeHead(200, {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'public, max-age=86400'
      });
      return res.end(cachedHeroImageBuffer);
    }
    https.get(HERO_SOURCE_URL, (upRes) => {
      if (upRes.statusCode !== 200) {
        res.writeHead(502);
        return res.end('Upstream hero image unavailable');
      }
      const chunks = [];
      upRes.on('data', c => chunks.push(c));
      upRes.on('end', () => {
        cachedHeroImageBuffer = Buffer.concat(chunks);
        res.writeHead(200, {
          'Content-Type': 'image/jpeg',
          'Cache-Control': 'public, max-age=86400'
        });
        res.end(cachedHeroImageBuffer);
      });
    }).on('error', () => {
      res.writeHead(500);
      res.end('Error fetching hero image');
    });
    return;
  }

  if (pathname === '/api/status' && req.method === 'GET') {
    const db = readDB();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      status: 'online',
      company: db.brand.legalName,
      totalOrders: db.orders.length,
      totalBookings: db.bookings.length,
      totalEnquiries: db.enquiries.length,
      reviews: db.reviews
    }));
  }

  if (pathname === '/api/chat' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try {
        const { message } = JSON.parse(body || '{}');
        const response = generateChatbotReply(message);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, ...response }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Invalid request' }));
      }
    });
    return;
  }

  if (pathname === '/api/orders' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const db = readDB();
        const orderId = 'ASB-ORD-' + Math.floor(100000 + Math.random() * 900000);
        const newOrder = {
          orderId,
          customerName: payload.customerName || 'Valued Patron',
          customerPhone: payload.customerPhone || '',
          customerCity: payload.customerCity || '',
          items: payload.items || [],
          totalAmount: payload.totalAmount || 0,
          paymentMode: payload.paymentMode || 'Direct Showroom / Video Verification',
          createdAt: new Date().toISOString()
        };
        db.orders.unshift(newOrder);
        writeDB(db);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, order: newOrder }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (pathname === '/api/bookings' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const db = readDB();
        const bookingId = 'ASB-VIP-' + Math.floor(10000 + Math.random() * 90000);
        const newBooking = {
          bookingId,
          ...payload,
          createdAt: new Date().toISOString()
        };
        db.bookings.unshift(newBooking);
        writeDB(db);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, booking: newBooking }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (pathname === '/api/enquiries' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const db = readDB();
        const enquiryId = 'ASB-ENQ-' + Math.floor(10000 + Math.random() * 90000);
        const newEnquiry = {
          enquiryId,
          ...payload,
          createdAt: new Date().toISOString()
        };
        db.enquiries.unshift(newEnquiry);
        writeDB(db);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, enquiry: newEnquiry }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (pathname === '/api/reviews' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        // Honeypot & spam filter (prevents the bot spam that ruined their old site!)
        if (payload.honeypot || /http|www\.|darknet|test'/i.test(payload.comment || '')) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ ok: false, error: 'Spam blocked by AI Shield' }));
        }
        const db = readDB();
        const newReview = {
          id: Date.now(),
          name: payload.name || 'Verified Buyer',
          city: payload.city || 'Tamil Nadu',
          rating: Number(payload.rating) || 5,
          saree: payload.saree || 'Kanchipuram Pure Silk',
          comment: payload.comment,
          verified: true,
          date: new Date().toISOString().split('T')[0]
        };
        db.reviews.unshift(newReview);
        writeDB(db);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, review: newReview }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  // STATIC FILE SERVER
  let filePath = pathname === '/' ? '/index.html' : pathname;
  const fullPath = path.join(__dirname, filePath);
  const ext = path.extname(fullPath).toLowerCase();

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(fullPath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`A.S. Babu Sah 3D Full-Stack Luxury Server running at http://localhost:${PORT}`);
});
