const { hash } = require("bcrypt");

const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/user_management");

const userSchema = mongoose.Schema({
  email: String,
  name: String,
  phone_number: String,
  dob: String,
  hashed_password: String,
});

module.exports = mongoose.model("User", userSchema);
