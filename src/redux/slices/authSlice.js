// import { createSlice } from "@reduxjs/toolkit"

// const initialState = {
//   isAuthenticated: false,
//   name: "",
//   role: "",
//   id: null,
// }

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     login(state, { payload }) {
//       state.isAuthenticated = true
//       state.name = payload.name
//       state.role = payload.role
//       state.id = payload.id || null
//     },
//     logout(state) {
//       state.isAuthenticated = false
//       state.name = ""
//       state.role = ""
//       state.id = null
//     },
//   },
// })

// export const { login, logout } = authSlice.actions
// export default authSlice.reducer
 import React from 'react'
 
 function authSlice() {
   return (
     <div>authSlice</div>
   )
 }
 
 export default authSlice