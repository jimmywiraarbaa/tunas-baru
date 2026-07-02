import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Signature effect dari referensi: teks manifesto muncul kata per kata saat di-scroll
const manifesto =
    'Setiap gelang adalah mahakarya — dirangkai dengan presisi, memancarkan keberanian dan keanggunan dalam detail terkecil.'

export default function Intro() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const words = manifesto.split(' ')

  return (
    <section
      className="section"
      style={{
        background:
          'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)',
      }}
    >
      <div className="container" ref={ref}>
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'block', marginBottom: '2rem' }}
        >
          Filosofi Kami
        </motion.span>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(1.8rem, 5.5vw, 4.5rem)',
            lineHeight: 1.15,
            letterSpacing: '0.01em',
            color: 'var(--text)',
            maxWidth: 1000,
          }}
        >
          {words.map((word, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            return <Word key={i} progress={scrollYProgress} range={[start, end]}>{word}</Word>
          })}
        </p>
      </div>
    </section>
  )
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span style={{ opacity, y, display: 'inline-block', marginRight: '0.25em' }}>
      {children}
    </motion.span>
  )
}
