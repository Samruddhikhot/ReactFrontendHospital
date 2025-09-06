// import { createSlice } from "@reduxjs/toolkit"
// import { mockBills } from "../../data/mockData"

// const billingSlice = createSlice({
//   name: "billing",
//   initialState: {
//     list: mockBills,
//   },
//   reducers: {
//     addBill(state, { payload }) {
//       state.list.unshift(payload)
//     },
//     markBillPaid(state, { payload }) {
//       const bill = state.list.find((b) => b.id === payload)
//       if (bill) bill.status = "Paid"
//     },
//   },
// })

// export const { addBill, markBillPaid } = billingSlice.actions
// export default billingSlice.reducer
import React from 'react'

function billingSlice() {
  return (
    <div>billingSlice</div>
  )
}

export default billingSlice