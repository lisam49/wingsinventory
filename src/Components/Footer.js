import React from 'react'

export default function Footer() {
  const socials = [
    { name: 'Facebook', url: 'https://facebook.com', icon: '' },
    { name: 'Instagram', url: 'https://instagram.com', icon: '' },
    
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: '' },
  ]

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-info">
          All rights reserved © 2025 by Lisebo Mokhutsoane | Email: 
          <a href="mailto:lisebomokhutsoane@gmail.com"> lisebomokhutsoane@gmail.com</a>
        </div>
        <div className="footer-socials">
          {socials.map(s => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <span className="icon">{s.icon}</span>
              <span>{s.name}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
