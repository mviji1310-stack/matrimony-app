import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/**
 * CREATE RAZORPAY ORDER
 */
export const createOrder = createAsyncThunk(
  "payment/createOrder",
  async ({ amount, profileId }, { rejectWithValue }) => {
    try {
      const res = await axios.post("/api/v1/payment", {
        amount,
        profileId,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

/**
 * VERIFY PAYMENT
 */
export const verifyPayment = createAsyncThunk(
  "payment/verifyPayment",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axios.post("/api/v1/payment", data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    orderData: null,
    payment: null,
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetPayment: (state) => {
      state.orderData = null;
      state.payment = null;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orderData = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verifyPayment.fulfilled, (state, action) => {
        state.success = action.payload.success;
        state.payment = action.payload.payment;
      });
  },
});

export const { resetPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
