
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = "mongodb+srv://243015012_db_user:NURNAHARMOWLA@nextgen.x186jdk.mongodb.net/hiddenhorizon?retryWrites=true&w=majority";

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing from .env file");
    }

    console.log("MongoDB URI loaded:", mongoURI.startsWith("mongodb"));

    await mongoose.connect(mongoURI);

    console.log("MongoDB Connected Successfully!");

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
