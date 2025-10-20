// src/routes/authRoutes.js

const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// Import the User model from your Sequelize setup
const { User } = require("../models");

require('dotenv').config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// Signup route (using Sequelize)
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);

    // Use Sequelize's create method instead of a raw query
    const newUser = await User.create({
      name,
      email,
      password_hash: hashed,
    });

    // Manually create the user object to return, excluding the password
    const userResponse = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    };

    res.status(201).json({ user: userResponse });
  } catch (err) {
    console.error(err);
    // Handle potential duplicate email error
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: "Email already in use." });
    }
    res.status(500).json({ error: "Signup failed" });
  }
});

// Login route (using Sequelize)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Use Sequelize's findOne method
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

module.exports = router;