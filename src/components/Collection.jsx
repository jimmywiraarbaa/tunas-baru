import { motion } from 'framer-motion'

const items = [
  { img: '/tiga-gelang-pandora.jpeg', name: 'Set Tiga Gelang', span: 'feature' },
  { img: '/pandora-hitam.jpeg', name: 'Gelang Hitam', span: 'wide' },
  { img: '/pandora-merah.jpeg', name: 'Gelang Merah', span: 'tall' },
]

export default function Collection() {
  return (
    <section id="koleksi" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.8rem, 4.5vw, 3rem)',
            fontWeight: 400,
            marginBottom: 'clamp(2rem, 5vw, 3.5rem)',
            letterSpacing: '0.02em',
          }}
        >
          Koleksi
        </motion.h2>

        <div className="bento">
          {items.map((item, i) => (
            <BentoCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        .bento {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          grid-auto-rows: 240px;
          gap: clamp(0.9rem, 2vw, 1.4rem);
        }
        .bento-feature { grid-column: 1 / -1; grid-row: span 2; }
        .bento-wide   { grid-column: 1 / -1; grid-row: span 1; }
        .bento-tall   { grid-column: 1 / -1; grid-row: span 2; }

        @media (min-width: 760px) {
          .bento { grid-auto-rows: 220px; }
          .bento-feature { grid-column: span 2; grid-row: span 2; }
          .bento-wide   { grid-column: 1 / 2; grid-row: span 2; }
          .bento-tall   { grid-column: 2 / 3; grid-row: span 2; }
        }
      `}</style>
    </section>
  )
}

function BentoCard({ item, index }) {
  const spanClass =
    item.span === 'feature'
      ? 'bento-feature'
      : item.span === 'wide'
        ? 'bento-wide'
        : 'bento-tall'

  return (
    <motion.article
      className={`bento-item ${spanClass}`}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius)', cursor: 'pointer', background: 'var(--bg-2)' }}
    >
      <motion.img
        src={item.img}
        alt={item.name}
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, transparent 50%, rgba(10,10,10,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: 'clamp(1.1rem, 2.5vw, 1.8rem)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: 'clamp(1.05rem, 2.2vw, 1.5rem)',
            letterSpacing: '0.02em',
          }}
        >
          {item.name}
        </h3>
        <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>
          0{index + 1}
        </span>
      </div>
    </motion.article>
  )
}
