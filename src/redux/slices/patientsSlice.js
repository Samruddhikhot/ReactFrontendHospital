// import { createSlice } from "@reduxjs/toolkit"
// import { mockPatients } from "../../data/mockData"

// const initialState = {
//   list: [
//     { id: "P1001", name: "John Doe", phone: "212-555-0101", address: "12 Maple St", medicalHistory: "BP" },
//     {
//       id: "P1002",
//       name: "Jane Smith",
//       phone: "212-555-0102",
//       address: "34 Oak Ave",
//       medicalHistory: "Allergy: Penicillin",
//     },
//   ],
//   mockPatients,
// }

// const patientsSlice = createSlice({
//   name: "patients",
//   initialState,
//   reducers: {
//     addPatient(state, { payload }) {
//       state.list.push(payload)
//     },
//     updatePatient(state, { payload }) {
//       const idx = state.list.findIndex((p) => p.id === payload.id || p.name === payload.name)
//       if (idx !== -1) state.list[idx] = payload
//       else state.list.push(payload)
//     },
//   },
// })

// export const { addPatient, updatePatient } = patientsSlice.actions
// export default patientsSlice.reducer
import React from 'react'

function patientsSlice() {
  return (
    <div>patientsSlice</div>
  )
}

export default patientsSlice