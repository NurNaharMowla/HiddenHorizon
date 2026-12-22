const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = "mongodb+srv://admin:admin1234@nextgen.x186jdk.mongodb.net/hiddenhorizon?retryWrites=true&w=majority";

    await mongoose.connect(mongoURI, {
      family: 4,
      tlsAllowInvalidCertificates: true,
      serverSelectionTimeoutMS: 15000,
    });

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;