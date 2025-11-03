import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export const fetchTransactions = createAsyncThunk('transactions/fetch', async (params = {}) => {
  const res = await axios.get(`${API_BASE}/transactions`, { params })
  return res.data
})

export const createTransaction = createAsyncThunk('transactions/create', async (payload) => {
  const res = await axios.post(`${API_BASE}/transactions`, payload)
  return res.data
})

const slice = createSlice({
  name: 'transactions',
  initialState: { items: [], total: 0, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (s) => { s.status = 'loading' })
      .addCase(fetchTransactions.fulfilled, (s, a) => { s.status = 'idle'; s.items = a.payload.items; s.total = a.payload.total })
      .addCase(fetchTransactions.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })
      .addCase(createTransaction.fulfilled, (s, a) => { s.items.unshift(a.payload); s.total += 1 })
  }
})

export default slice.reducer
