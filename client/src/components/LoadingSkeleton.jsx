export function LoadingSkeleton({ className = '' }) {
  return (
    <div className={`animate-pulse rounded-[28px] bg-slate-200/70 p-6 dark:bg-slate-800/70 ${className}`}>
      <div className="mb-4 h-6 w-3/4 rounded-full bg-slate-300 dark:bg-slate-700" />
      <div className="space-y-3">
        <div className="h-4 rounded-full bg-slate-300 dark:bg-slate-700" />
        <div className="h-4 rounded-full bg-slate-300 dark:bg-slate-700 w-5/6" />
        <div className="h-4 rounded-full bg-slate-300 dark:bg-slate-700 w-2/3" />
      </div>
    </div>
  )
}
