import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { PanelCard } from '../components/cards/PanelCard'
import { analyticsCards, cashflowData, categoryChartData, spendingHeatmap } from '../data/mockData'

const categoryColors = ['#2563EB', '#22C55E', '#F59E0B', '#EF4444', '#7C3AED']

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <PanelCard title="Financial trends">
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashflowData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 24, border: 'none', backgroundColor: '#0f172a', color: '#fff' }} />
                <Area type="monotone" dataKey="income" stroke="#2563EB" fill="url(#trendGradient)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </PanelCard>
        <PanelCard title="Category analysis">
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryChartData} dataKey="value" nameKey="name" innerRadius={72} outerRadius={108} paddingAngle={6}>
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${entry.name}`} fill={categoryColors[index % categoryColors.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </PanelCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
        <PanelCard title="Executive summary">
          <div className="grid gap-4 sm:grid-cols-3">
            {analyticsCards.map((item) => (
              <div key={item.label} className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-800/80 dark:bg-slate-950">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </PanelCard>

        <PanelCard title="Spending heatmap">
          <div className="space-y-3">
            {spendingHeatmap.map((item) => (
              <div key={item.day} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                  <span>{item.day}</span>
                  <span className="font-semibold text-slate-950 dark:text-white">{item.value}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-sky-500" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
