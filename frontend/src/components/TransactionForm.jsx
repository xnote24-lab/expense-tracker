import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createTransaction } from '../features/transactions/transactionsSlice'

export default function TransactionForm({ onAdded }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ type: 'expense', amount: '', description: '', category: '', date: new Date().toISOString().slice(0, 10) })
  const [loading, setLoading] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const payload = { ...form, amount: parseFloat(form.amount), date: new Date(form.date).toISOString() }
    try {
      await dispatch(createTransaction(payload)).unwrap()
      setForm({ type: 'expense', amount: '', description: '', category: '', date: new Date().toISOString().slice(0, 10) })
      onAdded && onAdded()
    } catch (err) {
      console.error(err)
      alert(err?.message || 'Failed to add')
    } finally { setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="flex gap-2">
        <select name="type" value={form.type} onChange={onChange} className="border p-2 rounded">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input name="amount" value={form.amount} onChange={onChange} placeholder="Amount" className="border p-2 rounded flex-1" />
        <input name="date" type="date" value={form.date} onChange={onChange} className="border p-2 rounded" />
      </div>

      <div className="flex gap-2">
        <input name="category" value={form.category} onChange={onChange} placeholder="Category" className="border p-2 rounded flex-1" />
        <input name="description" value={form.description} onChange={onChange} placeholder="Description" className="border p-2 rounded flex-1" />
      </div>

      <div>
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
          {loading ? 'Saving...' : 'Add'}
        </button>
      </div>
    </form>
  )
}
