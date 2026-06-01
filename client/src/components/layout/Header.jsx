import { motion } from 'framer-motion'
import { Bell, Moon, SunMedium, Search, LogOut } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export function Header() {
  const [theme, setTheme] = useState('light')
  const { user, logout } = useAuth()

  useEffect(() => {
    const current = window.localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    setTheme(current)
    document.documentElement.classList.toggle('dark', current === 'dark')
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <header className="rounded-[32px] border border-slate-200/80 bg-white/90 p-5 shadow-card backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Welcome back{user ? `, ${user.name}` : ''}</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Your financial command center</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 rounded-3xl border border-slate-200/80 bg-slate-100 px-4 py-3 text-slate-600 shadow-sm dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-200">
            <Search className="h-4 w-4" />
            <input type="search" placeholder="Search transactions" className="w-full bg-transparent text-sm placeholder:text-slate-400 focus:outline-none" />
          </div>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark mode"
            className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-slate-200/80 bg-white text-slate-700 shadow-sm transition duration-200 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </motion.button>
          <button
            onClick={logout}
            className="inline-flex h-12 items-center justify-center rounded-3xl border border-slate-200/80 bg-slate-100 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </button>
          <button className="inline-flex h-12 items-center justify-center rounded-3xl border border-slate-200/80 bg-slate-100 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800">
            <Bell className="mr-2 h-4 w-4" /> Alerts
          </button>
        </div>
      </div>
    </header>
  )
}
