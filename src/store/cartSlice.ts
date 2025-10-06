import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CartState {
  items: Record<string, number> 
  orderCount: number
}

const initialState: CartState = { items: {}, orderCount: 0, }

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const { id, quantity } = action.payload
      if (quantity <= 0) delete state.items[id]
      else state.items[id] = quantity
    },
    increment: (state, action: PayloadAction<{ id: string; step?: number; limit?: number }>) => {
      const { id, step = 1, limit } = action.payload
      const current = state.items[id] ?? 0
      const next = current + step
      if (limit === undefined || next <= limit) state.items[id] = next
    },
    decrement: (state, action: PayloadAction<{ id: string; step?: number }>) => {
      const { id, step = 1 } = action.payload
      const current = state.items[id] ?? 0
      const next = Math.max(0, current - step)
      if (next === 0) delete state.items[id]
      else state.items[id] = next
    },
    clearCart: (state) => { state.items = {} },
    placeOrder: (state) => {
      state.orderCount += 1
      state.items = {}
    },
  },
})

export const { setQuantity, increment, decrement, clearCart, placeOrder } = cartSlice.actions
export default cartSlice.reducer
