import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./slices/authSlice"
import patientsReducer from "./slices/patientsSlice"
import doctorsReducer from "./slices/doctorsSlice"
import appointmentsReducer from "./slices/appointmentsSlice"
import billingReducer from "./slices/billingSlice"
import medicinesReducer from "./slices/medicinesSlice"

const store = configureStore({
  reducer: {
    auth: authReducer,
    patients: patientsReducer,
    doctors: doctorsReducer,
    appointments: appointmentsReducer,
    billing: billingReducer,
    medicines: medicinesReducer,
  },
})

export default store
