import mongoose from "mongoose";

export const connectDB = async () =>
  await mongoose
    .connect(process.env.MONGODB_DEPLOY_URI!)
    .then(() => {
      console.log("DB Connected Successfully");
    })
    .catch((error) => {
      console.log("Failed To Connect: ", error.message);
    });

