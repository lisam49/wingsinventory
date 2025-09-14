import React, { useEffect, useState } from 'react'

function Api(url, opts) {
  return fetch(url, opts).then(r => r.json())
}

export default function Products() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ name: '', description: '', category: 'Food', price: 0, quantity: 0 })
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState(null)

  useEffect(() => { load() }, [])

  function load() {
    setLoading(true)
    Api('/api/products').then(d => {
      setProducts(d)
      setLoading(false)
    })
  }

  function save(e) {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price), quantity: Number(form.quantity) }

    if (editing) {
      Api('/api/products/' + editing.id, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(() => {
        resetForm()
        setAlert('Product updated')
        setTimeout(() => setAlert(null), 2000)
      })
    } else {
      Api('/api/products', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(() => {
        resetForm()
        setAlert('Product added')
        setTimeout(() => setAlert(null), 2000)
      })
    }
  }

  function resetForm() {
    setForm({ name: '', description: '', category: 'Food', price: 0, quantity: 0 })
    setEditing(null)
    load()
  }

  function edit(p) {
    setEditing(p)
    setForm({ name: p.name, description: p.description, category: p.category, price: p.price, quantity: p.quantity })
  }

  function remove(id) {
    if (!window.confirm('Delete product?')) return
    Api('/api/products/' + id, { method: 'DELETE' }).then(() => load())
  }

  function changeStock(id, change) {
    const note = prompt('Note for transaction (optional):', '')
    if (note === null) return // cancelled
    Api('/api/products/' + id + '/stock', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ change, note })
    }).then(() => load())
  }

  return (
    <div>
      <h3>Product Management</h3>
      {alert && <div className="badge">{alert}</div>}

      <form onSubmit={save} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
        <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          <option>Food</option>
          <option>Drink</option>
          <option>Other</option>
        </select>
        <input type="number" placeholder="Price (M)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input type="number" placeholder="Quantity" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} />
        <button className="btn" type="submit">{editing ? 'Update' : 'Add'}</button>
        {editing && (
          <button
            type="button"
            className="btn"
            onClick={() => resetForm()}
          >
            Cancel
          </button>
        )}
      </form>

      <div style={{ marginTop: 12 }}>
        <h4>Existing Products {loading && ' (loading...)'}</h4>
        <div style={{ display: 'grid', gap: 8 }}>
          {products.map(p => (
            <div key={p.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{p.name}</strong> <small style={{ color: 'var(--muted)' }}>M{p.price} • {p.category}</small>
                <div style={{ color: 'var(--muted)' }}>{p.description}</div>
                <div style={{ marginTop: 6 }}>Stock: <strong>{p.quantity}</strong></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn" onClick={() => edit(p)}>Edit</button>
                  <button className="btn" onClick={() => remove(p.id)}>Delete</button>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn" onClick={() => changeStock(p.id, +10)}>+10</button>
                  <button className="btn" onClick={() => changeStock(p.id, -1)}>-1 (sell)</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
