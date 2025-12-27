// paymentAdminSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ================== FETCH ALL PAYMENTS ==================
export const fetchAdminPayments = createAsyncThunk(
  "adminPayment/fetchAdminPayments",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("/api/v1/admin/payments");
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data || "Error fetching payments");
    }
  }
);

// ================== FETCH PAYMENT DATA FOR APPROVAL ==================
export const fetchPayments = createAsyncThunk(
  "adminPayments/fetchPayments",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("/api/v1/admin/payments/all");
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data || "Error fetching payments");
    }
  }
);

// ================== DELETE PAYMENT ==================
export const deletePayment = createAsyncThunk(
  "adminPayments/deletePayment",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`/api/v1/admin/payments/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response.data || "Error deleting payment");
    }
  }
);

// ================== APPROVE PAYMENT ==================
export const approvePayment = createAsyncThunk(
  "adminPayments/approvePayment",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.patch(`/api/v1/admin/payments/approve/${id}`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data || "Error approving payment");
    }
  }
);

const initialState = {
  payments: [],         // for AdminPayments component
  paymentData: [],      // for ApproveContact component
  loading: false,
  error: null,
  success: false,
};

const adminPaymentSlice = createSlice({
  name: "adminPayment",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // ================== FETCH ADMIN PAYMENTS ==================
    builder
      .addCase(fetchAdminPayments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAdminPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload;
      })
      .addCase(fetchAdminPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // ================== FETCH PAYMENTS FOR APPROVAL ==================
    builder
      .addCase(fetchPayments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentData = action.payload;
      })
      .addCase(fetchPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // ================== DELETE PAYMENT ==================
    builder
      .addCase(deletePayment.pending, (state) => {
        state.loading = true;
      })
      .addCase(deletePayment.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentData = state.paymentData.filter(
          (payment) => payment._id !== action.payload
        );
      })
      .addCase(deletePayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // ================== APPROVE PAYMENT ==================
    builder
      .addCase(approvePayment.pending, (state) => {
        state.loading = true;
      })
      .addCase(approvePayment.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentData = state.paymentData.map((payment) =>
          payment._id === action.payload._id ? action.payload : payment
        );
      })
      .addCase(approvePayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default adminPaymentSlice.reducer;
