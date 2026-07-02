import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const videos = [
  {
    src: '/video-gelang-1.mp4',
    title: 'Detail Handcraft',
    sub: 'Presisi setiap goresan',
  },
  {
    src: '/video-gelang-2.mp4',
    title: 'Kilau & Tekstur',
    sub: 'Cahaya yang menari',
  },
  {
    src: '/video-gelang-3.mp4',
    title: 'Gaya & Penampilan',
    sub: 'Statement abadi',
  },
];

export default function VideoShowcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <section
      id="video"
      ref={ref}
      className="section"
      style={{ background: 'var(--bg)' }}
    >
      <motion.div className="container" style={{ y }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'block', marginBottom: '1rem' }}
          >
            Sorotan
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)' }}
          >
            Sekilas Video
          </motion.h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {videos.map((v, i) => (
            <VideoCard key={v.src} {...v} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function VideoCard({ src, title, sub, index }) {
  return (
    <motion.figure
      className="glass"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      style={{
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        padding: '0.7rem',
      }}
    >
      <div
        style={{
          position: 'relative',
          borderRadius: 'calc(var(--radius) - 8px)',
          overflow: 'hidden',
          aspectRatio: '9 / 13',
        }}
      >
        <AutoVideo src={src} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, transparent 55%, rgba(10,10,10,0.85) 100%)',
            pointerEvents: 'none',
          }}
        />
        <figcaption
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: '1.5rem',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '1.25rem',
            }}
          >
            {title}
          </h3>
          <p style={{ fontSize: '0.9rem' }}>{sub}</p>
        </figcaption>
      </div>
    </motion.figure>
  );
}

function AutoVideo({ src }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });

  if (inView && ref.current && ref.current.paused) {
    ref.current.play().catch(() => {});
  } else if (!inView && ref.current && !ref.current.paused) {
    ref.current.pause();
  }

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  );
}
