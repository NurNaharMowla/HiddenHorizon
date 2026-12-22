const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = "mongodb://243015012_db_user:NURNAHARMOWLA@ac-avtg4z4-shard-00-00.x186jdk.mongodb.net:27017,ac-avtg4z4-shard-00-01.x186jdk.mongodb.net:27017,ac-avtg4z4-shard-00-02.x186jdk.mongodb.net:27017/hiddenhorizon?ssl=true&replicaSet=atlas-l8ccpd-shard-0&authSource=admin&retryWrites=true&w=majority";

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