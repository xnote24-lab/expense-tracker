import React, { useMemo } from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function SummaryChart({ items = [] }) {
  const data = useMemo(() => {
    const income = items.filter(i => i.type === 'income').reduce((s, x) => s + x.amount, 0)
    const expense = items.filter(i => i.type === 'expense').reduce((s, x) => s + x.amount, 0)
    return {
      labels: ['Income', 'Expense'],
      datasets: [{ data: [income, expense], backgroundColor: ['#10B981', '#EF4444'] }]
    }
  }, [items])

  return (
    <div>
      <h4 className="font-medium mb-2">Income vs Expense</h4>
      <Pie data={data} />
    </div>
  )
}
