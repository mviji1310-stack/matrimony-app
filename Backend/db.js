import mongoose from "mongoose";

export const ConnectMongoDatabase=()=>{
mongoose.connect(process.env.DB_URI).then((data)=>{
    console.log(`Connect MongoDB ${data.connection.host}`);
    
}).catch((err)=>{
    console.log(err.message);
    
})}