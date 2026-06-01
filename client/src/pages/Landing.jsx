import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Landing() {
  const { user, demoLogin } = useAuth()
  const navigate = useNavigate()
  const [demoLoading, setDemoLoading] = useState(false)
  const [demoError, setDemoError] = useState(null)

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  const handleDemoLogin = async () => {
    setDemoLoading(true)
    setDemoError(null)
    try {
      await demoLogin()
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setDemoError(error.message)
    } finally {
      setDemoLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-10 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="w-full max-w-6xl rounded-[36px] border border-slate-200/80 bg-white/90 p-10 shadow-card backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-8">
            <div className="rounded-[32px] bg-slate-950 p-10 text-white shadow-2xl shadow-slate-950/20 dark:bg-slate-900">
              <span className="inline-flex rounded-full bg-slate-700 px-4 py-2 text-sm uppercase tracking-[0.3em] text-slate-200">Smart Expense</span>
              <h1 className="mt-8 text-5xl font-semibold leading-tight">Craft your premium financial dashboard in minutes.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Start with secure account creation, then explore spending insights, budgets, and transaction intelligence in a beautifully designed fintech experience.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-3xl bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Create your account
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-3xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Sign in
                </Link>
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  disabled={demoLoading}
                  className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {demoLoading ? 'Starting demo…' : 'Try demo account'}
                </button>
              </div>
              {demoError ? (
                <p className="mt-4 text-sm text-rose-600">{demoError}</p>
              ) : null}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Secure sign-on</p>
                <h2 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Token-based auth protected</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Your dashboard runs on secure JWT login and persistent session storage.</p>
              </div>
              <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Instant insights</p>
                <h2 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Dashboard ready after signup</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Once registered, you land directly in the premium analytics dashboard with live backend data.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-8 dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Getting started</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Create an account to unlock your dashboard.</h2>
            <ul className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-slate-950 dark:bg-white" />
                Personalized budget tracking, AI-style insights, and fast transaction search.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-slate-950 dark:bg-white" />
                Secure password signup with backend API registration.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-slate-950 dark:bg-white" />
                Dashboard access immediately after login.
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                to="/register"
                className="rounded-3xl bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                Start free account
              </Link>
              <Link
                to="/login"
                className="rounded-3xl border border-slate-200/80 bg-transparent px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:border-slate-300 dark:border-slate-800/80 dark:text-slate-100"
              >
                Already have an account?
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
