const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["student", "recruiter"],
      required: [true, "Role is required"],
    },
    // Student-specific fields
    skills: {
      type: [String],
      default: [],
    },
    education: {
      type: String,
      default: "",
    },
    resume: {
      type: String, // filename of the uploaded PDF
      default: "",
    },
    // Recruiter-specific fields
    company: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
