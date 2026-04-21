import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/my_database');
    console.log('MongoDB Connected successfully');
  } catch (error) {
    console.error('Connection failed:', error.message);
    process.exit(1);
  }
};


