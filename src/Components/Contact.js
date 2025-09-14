import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setTimeout(() => setSubmitted(true), 700)
  }

  if (submitted)
    return (
      <div className="badge" style={{ textAlign: 'center', marginTop: 20 }}>
        Thank you! We’ll respond to your inquiry shortly.
      </div>
    )

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        required
        placeholder="Full Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        required
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <textarea
        required
        placeholder="Write your message here..."
        value={form.message}
        onChange={e => setForm({ ...form, message: e.target.value })}
        rows={5}
      />
      <button className="btn" type="submit">
        Submit Message
      </button>
    </form>
  )
}
