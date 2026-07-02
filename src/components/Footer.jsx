import { motion } from 'framer-motion'
import { Reveal } from './ui/Reveal'

export default function Footer() {
  return (
    <footer id="kontak" style={{ position: 'relative', background: 'var(--bg)', padding: 'clamp(4rem, 9vw, 8rem) 0 2.5rem' }}>
      <div className="container">
        {/* CTA */}
        <Reveal>
          <div
            className="glass-strong"
            style={{
              borderRadius: 'var(--radius)',
              padding: 'clamp(2.5rem, 6vw, 5rem)',
              textAlign: 'center',
              marginBottom: '4rem',
            }}
          >
            <span className="eyebrow" style={{ display: 'block', marginBottom: '1.2rem' }}>
              Mulai Perjalanan Anda
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
                marginBottom: '1.5rem',
              }}
            >
              Miliki Momen Berharga
            </h2>
            <p style={{ maxWidth: 480, margin: '0 auto 2rem', fontSize: '1.1rem' }}>
              Hubungi kami untuk menemukan gelang Pandora yang sempurna untuk Anda
              atau orang tercinta.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://wa.me/6282284691792?text=Halo%20kak%2C%20saya%20ingin%20pesan%20gelang%20pandora%20nya" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Hubungi Kami
              </a>
              <a href="https://maps.app.goo.gl/A4sCYHX1z9cG3nZK7" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Lokasi Toko
              </a>
            </div>
          </div>
        </Reveal>

        {/* Footer grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '2rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid var(--glass-border)',
          }}
        >
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '0.8rem' }}>
              TUNAS BARU
            </h3>
            <p style={{ fontSize: '0.9rem', maxWidth: 240 }}>
              Elegansi abadi dalam setiap gelang Pandora. Merayakan momen berharga Anda.
            </p>
          </div>

          <FooterCol
            title="Koleksi"
            links={['Gelang Hitam', 'Gelang Merah', 'Set Tiga Gelang', 'Semua Produk']}
          />
          <FooterCol title="Bantuan" links={['Pengiriman', 'Pengembalian', 'Garansi', 'FAQ']} />
          <SocialCol />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.82rem',
            color: 'var(--text-dim)',
          }}
        >
          <span>© {new Date().getFullYear()} TUNAS BARU. Hak cipta dilindungi.</span>
          <span>Dibuat dengan ♥ untuk para pencinta keindahan.</span>
        </motion.div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>
        {title}
      </h4>
      <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
        {links.map((l) => (
          <li key={l}>
            <a
              href="#kontak"
              style={{ fontSize: '0.9rem', color: 'var(--text-dim)', transition: 'color .25s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const WA_URL =
  'https://wa.me/6282284691792?text=Halo%20kak%2C%20saya%20ingin%20pesan%20gelang%20pandora%20nya'

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/yeliaharmawita?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@yeli15893?is_from_webapp=1&sender_device=pc',
  },
  { label: 'WhatsApp', href: WA_URL },
]

function SocialCol() {
  return (
    <div>
      <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>
        Ikuti Kami
      </h4>
      <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '0.9rem', color: 'var(--text-dim)', transition: 'color .25s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
