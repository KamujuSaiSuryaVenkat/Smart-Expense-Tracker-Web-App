import { motion } from 'framer-motion'

export function PanelCard({ title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-card backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-950 dark:text-white">{title}</h3>
      </div>
      {children}
    </motion.section>
  )
}
