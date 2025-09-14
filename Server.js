const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')
const bodyParser = require('body-parser')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const DB_PATH = path.join(__dirname, 'data', 'db.json')

// Helpers
function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8')
    return JSON.parse(raw)
  } catch (e) {
    return { products: [], customers: [], sales: [] }
  }
}

function writeDB(obj) {
  fs.writeFileSync(DB_PATH, JSON.stringify(obj, null, 2), 'utf8')
}

// ---------------------- Products ----------------------
app.get('/api/products', (req, res) => {
  const db = readDB()
  res.json(db.products)
})

app.post('/api/products', (req, res) => {
  const db = readDB()
  const p = req.body
  p.id = Date.now().toString()
  db.products.push(p)
  writeDB(db)
  res.json(p)
})

app.put('/api/products/:id', (req, res) => {
  const db = readDB()
  const id = req.params.id
  const idx = db.products.findIndex(x => x.id === id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  db.products[idx] = { ...db.products[idx], ...req.body }
  writeDB(db)
  res.json(db.products[idx])
})

app.delete('/api/products/:id', (req, res) => {
  const db = readDB()
  const id = req.params.id
  db.products = db.products.filter(x => x.id !== id)
  writeDB(db)
  res.json({ ok: true })
})

// Stock transactions (logs into sales)
app.post('/api/products/:id/stock', (req, res) => {
  const db = readDB()
  const id = req.params.id
  const { change, note } = req.body
  const p = db.products.find(x => x.id === id)
  if (!p) return res.status(404).json({ error: 'Not found' })
  p.quantity = (p.quantity || 0) + Number(change)
  db.sales = db.sales || []
  db.sales.push({
    id: Date.now().toString(),
    productId: id,
    change: Number(change),
    note: note || '',
    date: new Date().toISOString()
  })
  writeDB(db)
  res.json(p)
})

// ---------------------- Sales ----------------------
app.get('/api/sales', (req, res) => {
  const db = readDB()
  res.json(db.sales || [])
})

// ---------------------- Customers ----------------------
app.get('/api/customers', (req, res) => {
  const db = readDB()
  res.json(db.customers || [])
})

app.post('/api/customers', (req, res) => {
  const db = readDB()
  const c = req.body
  c.id = Date.now().toString()
  db.customers.push(c)
  writeDB(db)
  res.json(c)
})

const port = process.env.PORT || 4001
app.listen(port, () => console.log('✅ Server running on port', port))
