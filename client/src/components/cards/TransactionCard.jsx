import { motion } from 'framer-motion'

export function TransactionCard({ title, category, amount, time, label }) {
  const positive = amount >= 0
  return (
    <motion.article whileHover={{ y: -4 }} className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 shadow-md transition duration-200 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-950 dark:text-white">{title}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{category}</p>
        </div>
        <p className={`text-lg font-semibold ${positive ? 'text-emerald-600 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'}`}>
          {positive ? '+' : '-'}${Math.abs(amount).toFixed(2)}
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <span>{time}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">{label}</span>
      </div>
    </motion.article>
  )
}
