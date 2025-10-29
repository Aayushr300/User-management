const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userModel = require("../models/user");

router.post("/register", async (req, res) => {
  try {
    const { email, phone, name, dob, password } = req.body;

    if (!name || !dob || !password || (!email && !phone)) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await userModel.findOne({
      $or: [{ email }, { phone_number: phone }],
    });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    // Create user
    const newUser = await userModel.create({
      email,
      phone_number: phone,
      name,
      dob,
      hashed_password: hashed,
    });

    // Generate token
    const token = jwt.sign({ email: newUser.email }, "aayush", {
      expiresIn: "1h",
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      email: newUser.email,
      token,
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ message: "All fields are required" });
  }

  let user = await userModel.findOne({ email: email });
  if (!user) {
    return res.status(400).send({ message: "User not found" });
  }

  await bcrypt.compare(password, user.hashed_password, (err, result) => {
    if (result) {
      let token = jwt.sign({ email: email }, "aayush", { expiresIn: "1h" });
      res.cookie("token", token, { httpOnly: true });
      res.send({ message: "Login Successful", token: token, email });
    } else {
      return res.status(400).send({ message: "Invalid Credentials" });
    }
  });
});

router.post("/logout", (req, res) => {
  res.send("Admin Logout Route");
});

router.post("/profile", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      name: user.name,
      email: user.email,
      dob: user.dob,
    });
  } catch (error) {
    console.error("Error in /profile:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/users", async (req, res) => {
  try {
    const users = await userModel.find({}, "-__v");
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
