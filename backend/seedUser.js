import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./src/models/User.model.js"; // ⚠️ adjust path if needed
import dotenv from "dotenv";

dotenv.config();

const createUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.create({
      name: "Admin",
      email: "akashakash93161@gmail.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("User created successfully ✅");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createUser();