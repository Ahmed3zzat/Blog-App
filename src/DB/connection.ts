
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_DEPLOY_URI!);
    console.log("DB Connected Successfully");
  } catch (error) {
    console.log("Failed To Connect: ", error);
    throw error;
  }
};
