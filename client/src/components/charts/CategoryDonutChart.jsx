import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const colors = ['#2563EB', '#22C55E', '#F59E0B', '#EF4444', '#7C3AED']

export function CategoryDonutChart({ data }) {
  const chartData = data || []

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={72} outerRadius={110} paddingAngle={6}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${entry.name}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
