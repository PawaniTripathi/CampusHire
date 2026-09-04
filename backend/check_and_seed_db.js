const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
require("dotenv").config();

async function checkAndSeed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/campushire");
    console.log("✅ Successfully connected to MongoDB.");

    const users = await User.find({});
    console.log(`Found ${users.length} existing users in the database.`);

    const passwordHash = await bcrypt.hash("password123", 10);

    let student = await User.findOne({ email: "student@test.com" });
    if (!student) {
      student = await User.create({
        name: "Test Student",
        email: "student@test.com",
        password: passwordHash,
        role: "student",
        skills: ["JavaScript", "React"],
      });
      console.log("Created test student account.");
    } else {
      console.log("Test student account already exists.");
    }

    let recruiter = await User.findOne({ email: "recruiter@test.com" });
    if (!recruiter) {
      recruiter = await User.create({
        name: "Test Recruiter",
        email: "recruiter@test.com",
        password: passwordHash,
        role: "recruiter",
        company: "Tech Corp",
      });
      console.log("Created test recruiter account.");
    } else {
      console.log("Test recruiter account already exists.");
    }

    console.log("\n--- LOGIN CREDENTIALS ---");
    console.log("Student Login:");
    console.log("Email: student@test.com");
    console.log("Password: password123");
    console.log("\nRecruiter Login:");
    console.log("Email: recruiter@test.com");
    console.log("Password: password123");
    console.log("-------------------------\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error connecting to database:", error.message);
    process.exit(1);
  }
}

checkAndSeed();
