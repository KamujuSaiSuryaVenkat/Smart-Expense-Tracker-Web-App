import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Sparkles, ShieldCheck, Wallet } from 'lucide-react'
import { PanelCard } from '../components/cards/PanelCard'
import { CashflowChart } from '../components/charts/CashflowChart'
import { CategoryDonutChart } from '../components/charts/CategoryDonutChart'
import { TransactionCard } from '../components/cards/TransactionCard'
import { fetchBudgets, fetchExpenses, fetchInsights, seedSampleData } from '../services/api'
import { LoadingSkeleton } from '../components/LoadingSkeleton'
import { EmptyState } from '../components/EmptyState'

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

function groupTransactionsByDay(transactions) {
  const groups = transactions.reduce((acc, txn) => {
    const date = new Date(txn.date)
    const day = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    acc[day] = acc[day] || []
    acc[day].push(txn)
    return acc
  }, {})

  return Object.entries(groups)
    .sort((a, b) => new Date(b[0]) - new Date(a[0]))
    .map(([day, items]) => ({ day, items }))
}

function buildCategoryBreakdown(transactions) {
  const categoryMap = {}
  let total = 0
  transactions.forEach((txn) => {
    if (txn.type === 'expense') {
      total += txn.amount
      categoryMap[txn.category] = (categoryMap[txn.category] || 0) + txn.amount
    }
  })
  return Object.entries(categoryMap)
    .map(([name, value]) => ({ name, value: Math.round((value / total) * 100) || 0 }))
    .sort((a, b) => b.value - a.value)
}

function buildMonthlyCashflow(transactions) {
  const monthMap = {}
  transactions.forEach((txn) => {
    const date = new Date(txn.date)
    const month = date.toLocaleDateString('en-US', { month: 'short' })
    const type = txn.type === 'income' ? 'income' : 'expense'
    monthMap[month] = monthMap[month] || { month, income: 0, expense: 0 }
    monthMap[month][type] += txn.amount
  })
  return Object.values(monthMap).sort((a, b) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return months.indexOf(a.month) - months.indexOf(b.month)
  })
}

export default function Dashboard() {
  const [insights, setInsights] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [budgets, setBudgets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sampleLoading, setSampleLoading] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError(null)
      try {
        const [expensesData, budgetsData, insightsData] = await Promise.all([
          fetchExpenses(),
          fetchBudgets(new Date().toISOString().slice(0, 7)),
          fetchInsights()
        ])
        setTransactions(expensesData)
        setBudgets(budgetsData)
        setInsights(insightsData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const handleLoadSampleData = async () => {
    setSampleLoading(true)
    setError(null)
    try {
      await seedSampleData()
      const [expensesData, budgetsData, insightsData] = await Promise.all([
        fetchExpenses(),
        fetchBudgets(new Date().toISOString().slice(0, 7)),
        fetchInsights()
      ])
      setTransactions(expensesData)
      setBudgets(budgetsData)
      setInsights(insightsData)
    } catch (err) {
      setError(err.message)
    } finally {
      setSampleLoading(false)
    }
  }

  const transactionGroups = useMemo(() => groupTransactionsByDay(transactions), [transactions])
  const categoryBreakdown = useMemo(() => buildCategoryBreakdown(transactions), [transactions])
  const monthlyCashflow = useMemo(() => buildMonthlyCashflow(transactions), [transactions])

  const budgetHealth = useMemo(() => {
    const totals = transactions.reduce((acc, txn) => {
      if (txn.type === 'expense') {
        acc[txn.category] = (acc[txn.category] || 0) + txn.amount
      }
      return acc
    }, {})
    return budgets.map((budget) => {
      const spent = totals[budget.category] || 0
      const usage = budget.limit ? Math.min(100, Math.round((spent / budget.limit) * 100)) : 0
      return {
        title: budget.category,
        used: usage,
        limit: budget.limit,
        accent: usage >= 90 ? 'warning' : usage >= 75 ? 'warning' : 'success'
      }
    })
  }, [budgets, transactions])

  if (loading) {
    return <LoadingSkeleton className="w-full max-w-4xl mx-auto" />
  }

  if (error) {
    return <EmptyState title="Unable to load dashboard" description={error} />
  }

  if (!insights) {
    return <EmptyState title="No financial data" description="Connect your account to begin seeing smart insights and budget recommendations." />
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <PanelCard title="Financial command center">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-gradient-to-br from-slate-950 to-slate-800 p-6 text-white shadow-card">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-300">Net Worth</p>
              <p className="mt-4 text-4xl font-semibold">{formatCurrency(insights.summary.netSavings)}</p>
              <p className="mt-3 max-w-xl text-sm text-slate-300">Your portfolio is keeping pace. The dashboard tracks spending, savings, and unexpected alerts.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm text-white/90">
                  <ShieldCheck className="h-4 w-4" /> Secure
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm text-white/90">
                  <Sparkles className="h-4 w-4" /> Intelligent
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Cash available</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{formatCurrency(insights.summary.totalEarned - insights.summary.totalSpent)}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Your available cash is up-to-date based on income and spend.</p>
              </div>
              <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Savings pulse</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{Math.round(insights.summary.savingsRateMonthly)}%</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Estimated monthly savings trend from your latest activity.</p>
              </div>
            </div>
          </div>
          <div className="mt-8 rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Cashflow visualization</p>
                <p className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">Momentum chart</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-3xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-950">
                <ArrowUpRight className="h-4 w-4" /> {insights.budgetAlerts.length > 0 ? 'Alerts active' : 'Stable'}
              </span>
            </div>
            <CashflowChart data={monthlyCashflow} />
          </div>
        </PanelCard>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-card backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Insight signal</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">Budget health score</h3>
              </div>
              <div className="rounded-3xl bg-slate-100 px-4 py-3 text-lg font-semibold text-slate-950 dark:bg-slate-800 dark:text-white">{Math.min(100, 80 + insights.budgetAlerts.length * -5)}</div>
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">This score combines your spending pace, budget alerts, and savings momentum.</p>
          </div>
          <PanelCard title="Monthly highlights">
            <div className="space-y-4">
              {insights.recommendations.slice(0, 3).map((tip, index) => (
                <div key={index} className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-800/80 dark:bg-slate-950">
                  <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{tip}</p>
                </div>
              ))}
            </div>
          </PanelCard>
          <PanelCard title="Category breakdown">
            <CategoryDonutChart data={categoryBreakdown} />
            <div className="mt-6 grid gap-3">
              {categoryBreakdown.map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-3xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-slate-800/80 dark:bg-slate-950">
                  <span className="text-sm text-slate-700 dark:text-slate-200">{item.name}</span>
                  <span className="text-sm font-semibold text-slate-950 dark:text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </PanelCard>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.75fr]">
        <PanelCard title="Expense timeline">
          <div className="space-y-6">
            {transactionGroups.length === 0 ? (
              <div className="space-y-6">
                <EmptyState title="No transactions yet" description="Start tracking your first expense or income to populate the timeline." />
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleLoadSampleData}
                    disabled={sampleLoading}
                    className="rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                  >
                    {sampleLoading ? 'Uploading sample data…' : 'Load sample data'}
                  </button>
                </div>
              </div>
            ) : (
              transactionGroups.map((group) => (
                <div key={group.day} className="space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{group.day}</p>
                  <div className="space-y-3">
                    {group.items.map((txn) => (
                      <TransactionCard
                        key={txn._id}
                        title={txn.title}
                        category={txn.category}
                        amount={txn.amount}
                        time={new Date(txn.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        label={txn.category}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </PanelCard>

        <PanelCard title="Budget health meter">
          <div className="space-y-5">
            {budgetHealth.length === 0 ? (
              <EmptyState title="No budgets configured" description="Set up category budgets to monitor spend and receive alerts." />
            ) : (
              budgetHealth.map((budget) => (
                <div key={budget.title}>
                  <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    <span>{budget.title}</span>
                    <span>{budget.used}% / {budget.limit}%</span>
                  </div>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className={`h-full rounded-full ${budget.accent === 'success' ? 'bg-emerald-500' : budget.accent === 'warning' ? 'bg-amber-500' : 'bg-sky-500'}`} style={{ width: `${budget.used}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </PanelCard>
      </section>
    </div>
  )
}
