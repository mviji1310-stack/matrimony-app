import express from 'express';
import cors from "cors";

import profile from './routes/profileRoutes.js';
import login from './routes/otpRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import adminPaymentRoutes from './routes/adminPaymentRoutes.js'
import errorMiddleware from './middleware/error.js';

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/v1", profile);
app.use("/api/v1", login);
app.use("/api/v1", paymentRoutes);
app.use("/api/v1/admin", adminPaymentRoutes); // ADMIN PAYMENTS


// Error Handler
app.use(errorMiddleware);

export default app;
