import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MOGODB_URL);
    console.log("DB connected successfully");
  } catch (error) {
    console.log("Database not connected", error);
    process.exit(1);
  }
};

export default dbConnection;
