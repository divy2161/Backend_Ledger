const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Email is required to create an account"],
    trim: true,
    lowercase: true,
    match:
    unique: true,
  },
});
