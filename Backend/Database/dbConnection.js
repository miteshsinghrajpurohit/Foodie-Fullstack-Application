import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "Foodie",
    });
    console.log("Database connected successfully");
  } catch (error) {
    console.log(error);
    console.log("Error While Connecting Database");
  }
};
