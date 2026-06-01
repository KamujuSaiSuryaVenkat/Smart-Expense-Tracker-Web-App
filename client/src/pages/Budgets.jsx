import { PanelCard } from '../components/cards/PanelCard'
import { budgetMeters, insights } from '../data/mockData'

export default function Budgets() {
  return (
    <div className="space-y-6">
      <PanelCard title="Budget health dashboard">
        <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Spending limits</p>
            {budgetMeters.map((budget) => (
              <div key={budget.title} className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-800/80 dark:bg-slate-950">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-950 dark:text-white">{budget.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{budget.used}% used</p>
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className={`h-full rounded-full ${budget.accent === 'success' ? 'bg-emerald-500' : budget.accent === 'warning' ? 'bg-amber-500' : 'bg-sky-500'}`} style={{ width: `${budget.used}%` }} />
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Current pace is within healthy threshold.</p>
              </div>
            ))}
          </div>
          <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Forecast indicator</p>
            <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">$12.4k</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Expected spend for next month based on current budget velocity.</p>
            <div className="mt-6 space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">Alert threshold</p>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full w-[78%] rounded-full bg-amber-500" />
              </div>
              <div className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-200">
                <span>Current pace</span>
                <span>78%</span>
              </div>
            </div>
          </div>
        </div>
      </PanelCard>
      <div className="grid gap-6 xl:grid-cols-2">
        {insights.map((item) => (
          <div key={item.title} className="rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-card backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{item.title}</p>
            <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
