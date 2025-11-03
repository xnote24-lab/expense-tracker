import React from 'react'

export default function TransactionList({ items = [] }) {
  if (!items.length) return <div>No transactions yet</div>

  return (
    <div className="divide-y">
      {items.map(tx => (
        <div key={tx._id || tx.id} className="py-2 flex justify-between items-center">
          <div>
            <div className="font-medium">{tx.description || tx.category}</div>
            <div className="text-xs text-gray-500">{new Date(tx.date).toLocaleString()} • {tx.category}</div>
          </div>
          <div className={tx.type === 'income' ? 'text-green-600' : 'text-red-600'}>
            {tx.type === 'income' ? '+' : '-'}${Number(tx.amount).toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  )
}
