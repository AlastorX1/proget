const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

function ensureData(){ if(!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR); if(!fs.existsSync(ORDERS_FILE)) fs.writeFileSync(ORDERS_FILE, '[]'); }
function readOrders(){ ensureData(); const raw = fs.readFileSync(ORDERS_FILE, 'utf8'); try { return JSON.parse(raw||'[]'); } catch(e){ return []; } }
function writeOrders(list){ ensureData(); fs.writeFileSync(ORDERS_FILE, JSON.stringify(list, null, 2)); }

app.post('/api/checkout', (req, res) => {
  const order = req.body;
  if(!order || !order.items || !Array.isArray(order.items) || order.items.length===0){ return res.status(400).json({ error: 'Panier vide' }); }
  order.id = order.id || ('order-' + Date.now());
  order.receivedAt = new Date().toISOString();
  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);
  res.json({ ok: true, id: order.id });
});

app.get('/api/orders', (req, res) => { const orders = readOrders(); res.json(orders); });

app.listen(PORT, ()=> console.log(`Server listening on http://localhost:${PORT}`));
