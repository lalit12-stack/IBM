const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

const { login, register } = require("../Controllers/auth.controller");

router.post("/register", register);
router.post("/login", login);


/* =====================
   FORGOT PASSWORD
===================== */
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const token = crypto.randomBytes(32).toString("hex");

  user.resetToken = token;
  user.resetTokenExpiry = Date.now() + 15 * 60 * 1000; // 15 min
  await user.save();

  // ⚠️ Abhi email nahi bhej rahe, link console me
  const resetLink = `http://localhost:5173/reset-password/${token}`;
  console.log("RESET LINK 👉", resetLink);

  res.json({ message: "Reset link sent to email" });
});

/* =====================
   RESET PASSWORD
===================== */
router.post("/reset-password/:token", async (req, res) => {
  const { password } = req.body;

  const user = await User.findOne({
    resetToken: req.params.token,
    resetTokenExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }

  user.password = password;
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;
  await user.save();

  res.json({ message: "Password changed successfully" });
});
module.exports = router;