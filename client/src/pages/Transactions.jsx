import { useEffect, useMemo, useState } from 'react'
import { Search, Funnel, Clock3, Tag } from 'lucide-react'
import { PanelCard } from '../components/cards/PanelCard'
import { TransactionCard } from '../components/cards/TransactionCard'
import { fetchExpenses } from '../services/api'
import { LoadingSkeleton } from '../components/LoadingSkeleton'
import { EmptyState } from '../components/EmptyState'

const typeFilters = ['All', 'Income', 'Expense']

function groupTransactionsByDay(transactions) {
  const groups = transactions.reduce((acc, txn) => {
    const date = new Date(txn.date)
    const dayKey = date.toISOString().slice(0, 10)
    if (!acc[dayKey]) {
      acc[dayKey] = { day: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }), items: [] }
    }
    acc[dayKey].items.push(txn)
    return acc
  }, {})

  return Object.entries(groups)
    .map(([dayKey, group]) => ({ date: new Date(dayKey), ...group }))
    .sort((a, b) => b.date - a.date)
}

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadTransactions = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchExpenses()
        setTransactions(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadTransactions()
  }, [])

  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      const matchesType =
        typeFilter === 'All' ||
        (typeFilter === 'Income' && txn.type === 'income') ||
        (typeFilter === 'Expense' && txn.type === 'expense')

      const search = searchTerm.trim().toLowerCase()
      const matchesSearch =
        search === '' ||
        txn.title.toLowerCase().includes(search) ||
        txn.category.toLowerCase().includes(search) ||
        (txn.description || '').toLowerCase().includes(search)

      return matchesType && matchesSearch
    })
  }, [transactions, searchTerm, typeFilter])

  const transactionGroups = useMemo(() => groupTransactionsByDay(filteredTransactions), [filteredTransactions])

  if (loading) {
    return <LoadingSkeleton className="w-full max-w-4xl mx-auto" />
  }

  if (error) {
    return <EmptyState title="Unable to load transactions" description={error} />
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <PanelCard title="Smart transaction timeline">
          <div className="space-y-6">
            {transactionGroups.length === 0 ? (
              <EmptyState title="No transactions match your filters" description="Try a different search term or reset the type filter." />
            ) : (
              transactionGroups.map((group) => (
                <div key={group.day} className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{group.day}</p>
                    <span className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">{group.items.length} items</span>
                  </div>
                  <div className="space-y-4">
                    {group.items.map((txn) => (
                      <TransactionCard
                        key={txn._id ?? txn.id}
                        title={txn.title}
                        category={txn.category}
                        amount={txn.amount}
                        time={new Date(txn.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        label={txn.type === 'income' ? 'Income' : txn.category}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </PanelCard>

        <PanelCard title="Filters & activity">
          <div className="space-y-5">
            <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800/80 dark:bg-slate-950">
              <div className="flex items-center gap-3 rounded-3xl bg-white px-4 py-3 dark:bg-slate-900">
                <Search className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search title, category, description"
                  className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
                />
              </div>
            </div>
            <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800/80 dark:bg-slate-950">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Type</p>
              <div className="mt-4 grid gap-3">
                {typeFilters.map((filter) => {
                  const isActive = filter === typeFilter
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setTypeFilter(filter)}
                      className={`rounded-3xl px-4 py-3 text-left text-sm transition ${isActive ? 'border-transparent bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950' : 'border border-slate-200/80 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900 dark:text-slate-200'}`}
                    >
                      {filter}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800/80 dark:bg-slate-950">
              <div className="flex items-center gap-3">
                <Funnel className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Smart filters activated</p>
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Filter transactions by category and type with instant preview.</p>
            </div>
            <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800/80 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4" /> Real-time sync</span>
                <span className="inline-flex items-center gap-2"><Tag className="h-4 w-4" /> Category intelligence</span>
              </div>
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
