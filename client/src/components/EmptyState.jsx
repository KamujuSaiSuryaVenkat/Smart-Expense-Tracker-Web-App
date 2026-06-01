export function EmptyState({ title, description }) {
  return (
    <div className="rounded-[28px] border border-dashed border-slate-300/80 bg-slate-50 p-8 text-center text-slate-700 dark:border-slate-700/80 dark:bg-slate-950 dark:text-slate-300">
      <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6">{description}</p>
    </div>
  )
}
