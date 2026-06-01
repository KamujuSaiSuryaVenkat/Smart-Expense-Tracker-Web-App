import { NavLink } from 'react-router-dom'
import { Home, CreditCard, PieChart, BarChart3, Settings } from 'lucide-react'
import { navItems } from '../../data/mockData'

const icons = {
  home: Home,
  'credit-card': CreditCard,
  'pie-chart': PieChart,
  'bar-chart-3': BarChart3,
  settings: Settings
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex h-[calc(100vh-32px)] w-full max-w-[280px] flex-col rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-card backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90">
      <div className="mb-10 flex items-center gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-950 to-slate-700 text-white shadow-lg shadow-slate-900/10">
          S
        </span>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Smart Expense</p>
          <h1 className="text-2xl font-semibold text-slate-950 dark:text-white">Command Center</h1>
        </div>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = icons[item.icon]
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10 dark:bg-slate-200/10 dark:text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
      <div className="mt-auto rounded-3xl border border-slate-200/80 bg-slate-50 p-5 text-sm text-slate-700 dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-300">
        <p className="font-semibold text-slate-950 dark:text-white">AI Financial Insights</p>
        <p className="mt-2 text-sm leading-6">Personalized alerts, budget coaching, and spending posture all in one place.</p>
      </div>
    </aside>
  )
}
