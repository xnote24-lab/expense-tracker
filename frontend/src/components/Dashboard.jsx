import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTransactions } from '../features/transactions/transactionsSlice'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'
import SummaryChart from './SummaryChart'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { items, status } = useSelector(s => s.transactions)
  const [filters, setFilters] = useState({})

  useEffect(() => {
    dispatch(fetchTransactions(filters))
  }, [dispatch, filters])

  const totals = items.reduce((acc, t) => {
    if (t.type === 'income') acc.income += t.amount
    else acc.expense += t.amount
    return acc
  }, { income: 0, expense: 0 })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white p-4 rounded shadow">
          <TransactionForm onAdded={() => dispatch(fetchTransactions(filters))} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Transactions</h2>
          {status === 'loading' ? <div>Loading...</div> : <TransactionList items={items} />}
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Summary</h3>
          <div className="mt-3">
            <div className="flex justify-between"><span>Income</span><span className="text-green-600">${totals.income.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Expense</span><span className="text-red-600">${totals.expense.toFixed(2)}</span></div>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <SummaryChart items={items} />
        </div>
      </div>
    </div>
  )
}
