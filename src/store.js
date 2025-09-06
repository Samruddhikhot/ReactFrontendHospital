import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./slices/authSlice"
import dataReducer from "./slices/dataSlice"
import bookingReducer from "./slices/bookingSlice"

const store = configureStore({
  reducer: {
    auth: authReducer,
    data: dataReducer,
    booking: bookingReducer,
  },
})

export default store
