import { motion } from 'framer-motion'

export default function GlassCard({
  children,
  className = '',
  variant = 'default',
  hover = true,
  ...rest
}) {
  const glassClass =
    variant === 'strong' ? 'glass-strong' : 'glass'

  return (
    <motion.div
      className={`${glassClass} ${hover ? 'glass-hover' : ''} ${className}`}
      style={{
        borderRadius: 'var(--radius)',
        padding: 'clamp(1.5rem, 3vw, 2.4rem)',
      }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
