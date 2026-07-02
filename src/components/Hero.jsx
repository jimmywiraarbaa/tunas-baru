import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Parallax layers
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1.05, 1.22])
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '55%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="beranda" ref={ref} className="vignette" style={{ position: 'relative', height: '100vh', minHeight: 640, overflow: 'hidden' }}>
      {/* Background image with parallax */}
      <motion.div style={{ position: 'absolute', inset: '-10% 0', y: yImg, scale: scaleImg }}>
        <img
          src="/pandora-hitam.jpeg"
          alt="Gelang Pandora Hitam"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </motion.div>

      {/* Dark gradient overlay for legibility */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.25) 40%, rgba(10,10,10,0.85) 100%)',
        }}
      />

      {/* Hero content — hanya judul */}
      <motion.div style={{ y: yText, opacity, position: 'relative', zIndex: 2, height: '100%' }}>
        <div
          className="container"
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.5rem, 15vw, 13rem)',
              lineHeight: 0.95,
              textShadow: '0 10px 60px rgba(0,0,0,0.6)',
              marginBottom: '2.5rem',
            }}
          >
            TUNAS BARU
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <a
              href="https://wa.me/6282284691792?text=Halo%20kak%2C%20saya%20ingin%20pesan%20gelang%20pandora%20nya"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Pesan
            </a>
            <a
              href="https://maps.app.goo.gl/A4sCYHX1z9cG3nZK7"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Lokasi Toko
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
