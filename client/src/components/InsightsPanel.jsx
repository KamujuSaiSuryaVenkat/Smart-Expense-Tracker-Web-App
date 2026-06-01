export function InsightsPanel({ title, description, tone }) {
  const toneStyles = {
    primary: 'bg-slate-900 text-white',
    success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-200',
    warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-200',
    danger: 'bg-rose-500/10 text-rose-700 dark:text-rose-200'
  }

  return (
    <div className={`rounded-[28px] border border-slate-200/80 p-5 shadow-sm dark:border-slate-800/80 ${toneStyles[tone]}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{description}</p>
    </div>
  )
}
