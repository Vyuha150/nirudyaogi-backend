import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "../src/models/User.js";

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Create admin user
const createAdmin = async () => {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: "admin@nirudyogi.com" });

    if (existingAdmin) {
      console.log("Admin user already exists!");
      console.log("Email:", existingAdmin.email);
      console.log("Role:", existingAdmin.role);
      return;
    }

    // Create new admin user
    const admin = await User.create({
      fullName: "Admin User",
      email: "admin@nirudyogi.com",
      phone: "9999999999",
      location: "Hyderabad",
      password: "admin123",
      role: "admin",
      membershipPaid: true,
    });

    console.log("Admin user created successfully!");
    console.log("Email:", admin.email);
    console.log("Password: admin123");
    console.log("Role:", admin.role);
  } catch (error) {
    console.error("Error creating admin:", error.message);
  }
};

// Run the script
const run = async () => {
  await connectDB();
  await createAdmin();
  await mongoose.connection.close();
  console.log("Database connection closed");
  process.exit(0);
};

run();
