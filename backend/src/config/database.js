
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Validate MongoDB URI
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is missing in .env file");
    }

    // MongoDB connection configuration
    const connection = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(
      `MongoDB Connected: ${connection.connection.host}`
    );

    console.log(
      `Database Name: ${connection.connection.name}`
    );

  } catch (error) {
    console.error("MongoDB Connection Failed!");
    console.error(error.message);

    process.exit(1);
  }
};

module.exports = connectDB; 

