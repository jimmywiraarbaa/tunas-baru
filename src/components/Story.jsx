import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from './ui/Reveal'

export default function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  // Sticky background image parallax + scale
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.35])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 0.7, 0.85])

  const chapters = [
    {
      kicker: 'Bab 01',
      title: 'Dibentuk dengan Hati',
      text: 'Setiap gelang Pandora dimulai dari satu benang inspirasi — dirancang oleh tangan-tangan terampil yang memahami makna di balik setiap detail.',
    },
    {
      kicker: 'Bab 02',
      title: 'Material Pilihan',
      text: 'Hanya material terbaik yang lolos seleksi. Dari perak sterling hingga kristal bercahaya, kualitas adalah janji kami.',
    },
    {
      kicker: 'Bab 03',
      title: 'Cerita Anda',
      text: 'Gelang bukan sekadar perhiasan. Ia menjadi saksi momen — hadiah, perayaan, dan kenangan yang akan diwariskan.',
    },
  ]

  return (
    <section id="cerita" ref={ref} style={{ position: 'relative' }}>
      {/* Sticky background */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', zIndex: 0 }}>
        <motion.div style={{ position: 'absolute', inset: '-15% 0', scale, y }}>
          <img
            src="/tiga-gelang-pandora.jpeg"
            alt="Tiga Gelang Pandora"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(10,10,10,0.65) 0%, rgba(10,10,10,0.45) 50%, rgba(10,10,10,0.9) 100%)',
            opacity: overlayOpacity,
          }}
        />
      </div>

      {/* Chapters scroll over the sticky background */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {chapters.map((c, i) => (
          <Chapter key={c.kicker} {...c} index={i} />
        ))}
      </div>
    </section>
  )
}

function Chapter({ kicker, title, text, index }) {
  return (
    <div
      className="container"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
      }}
    >
      <Reveal>
        <article
          className="glass"
          style={{
            borderRadius: 'var(--radius)',
            padding: 'clamp(1.8rem, 4vw, 3rem)',
            maxWidth: 460,
          }}
        >
          <span className="eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>
            {kicker}
          </span>
          <h3 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: '1rem' }}>
            {title}
          </h3>
          <p style={{ fontSize: '1.05rem' }}>{text}</p>
        </article>
      </Reveal>
    </div>
  )
}
