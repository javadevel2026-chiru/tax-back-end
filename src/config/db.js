import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { type } from 'os';
dotenv.config();
 
//5 functions
//1 will be exported by default, 4 will be exported by their name
const connectDB = async () => {
  try{
    // throw new Error("Err occurred");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  }
  catch(error){
    console.log(typeof error);
    console.log("MongoDB Connection Failed");
    console.log(error.message);
    //connect ECONNREFUSED ::1:27018, connect ECONNREFUSED 127.0.0.1:27018
  }
}

export async function disconnectDB() {
  try {
    await mongoose.connection.close();
    console.log('MongoDB Disconnected');
  } catch (error) {
    console.log('MongoDB Disconnect Failed');
    console.log(error.message);
    throw error;
  }
}

export default connectDB;
 