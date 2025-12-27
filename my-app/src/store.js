import { configureStore } from "@reduxjs/toolkit";
import biodataReducer from "./Slices/BioData";
import  userReducer  from "./Slices/loginSlice";
import paymentReducer from './Slices/paymentSlice'
import adminPaymentReducer from './Slices/paymentAdminSlice'

const store = configureStore({
  reducer: {
    biodata: biodataReducer,
    user:userReducer,
    payment: paymentReducer,
    adminPayment: adminPaymentReducer


  },
});

export default store;
