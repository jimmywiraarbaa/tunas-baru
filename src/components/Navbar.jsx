import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Koleksi', href: '#koleksi' },
  { label: 'Video', href: '#video' },
  { label: 'Cerita', href: '#cerita' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        padding: '1rem clamp(1rem, 4vw, 2rem)',
        transition: 'padding .3s ease',
      }}
    >
      <nav
        className="glass-strong"
        style={{
          width: '100%',
          maxWidth: 'var(--maxw)',
          borderRadius: 100,
          padding: scrolled ? '0.55rem 0.7rem 0.55rem 1.5rem' : '0.75rem 0.9rem 0.75rem 1.6rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'padding .3s ease',
        }}
      >
        <a
          href="#beranda"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 900, letterSpacing: '0.12em', fontSize: '1.05rem' }}
        >
          TUNAS BARU
        </a>

        <ul
          className="nav-links"
          style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center' }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'var(--text-dim)',
                  transition: 'color .25s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="https://wa.me/6282284691792?text=Halo%20kak%2C%20saya%20ingin%20pesan%20gelang%20pandora%20nya" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.6rem 1.3rem', fontSize: '0.85rem' }}>
          Belanja
        </a>

        <button
          className="nav-burger"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text)',
            fontSize: '1.5rem',
          }}
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="glass nav-mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute',
              top: '5rem',
              left: 'clamp(1rem,4vw,2rem)',
              right: 'clamp(1rem,4vw,2rem)',
              borderRadius: 'var(--radius)',
              padding: '1.5rem',
            }}
          >
            <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem' }}>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} style={{ fontSize: '1.1rem' }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
