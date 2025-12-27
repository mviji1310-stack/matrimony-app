// // import express from 'express';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import app from './app.js';


// dotenv.config({ path: "./backend/config.env" });

// const connectDB = async () => {
//   try {
//     const uri = process.env.DB_URI;
//     console.log("Mongo URI:", uri);

//     if (!uri) throw new Error("DB_URI missing");

//     await mongoose.connect(uri, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });

//     console.log("✅ MongoDB connected successfully!");
//   } catch (err) {
//     console.error("❌ MongoDB connection error:", err.message);
//   }
// };

// connectDB();

// const PORT = process.env.PORT || 8000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });


import app from './app.js';
import dotenv from 'dotenv';
import { ConnectMongoDatabase } from './db.js';
dotenv.config({path:"backend/config.env"})

ConnectMongoDatabase();

const port = process.env.PORT || 3000



app.listen(port,()=>{
  console.log('Server is running port 8000');
  
})