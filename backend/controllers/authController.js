import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { transporter } from "../config/mailer.js";


let otpStore = {}; // Temporary in-memory OTP store

// ✅ Send OTP before signup completion
export const sendOtp = async (req, res) => {
  try {
    const { email, name } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    const otp = Math.floor(100000 + Math.random() * 900000);
    otpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 }; // expires in 5 mins

    await transporter.sendMail({
      from: `"AI Task Manager" <jayakrishnavamsinamburu143@gmail.com>`,
      to: email,
      subject: "Verify your Email - OTP",
      text: `Hello ${name || "User"},\n\nYour OTP for registration is: ${otp}\n\nIt expires in 5 minutes.\n\n– AI Task Management System`
    });

    res.json({ msg: "OTP sent to your email" });
  } catch (err) {
    res.status(500).json({ msg: "Failed to send OTP" });
  }
};

// ✅ Complete registration after OTP verification
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, skills, experience, otp } = req.body;

    const otpData = otpStore[email];
    if (!otpData) return res.status(400).json({ msg: "OTP not sent" });
    if (Date.now() > otpData.expires)
      return res.status(400).json({ msg: "OTP expired" });
    if (otpData.otp != otp)
      return res.status(400).json({ msg: "Invalid OTP" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role || "member",
      skills,
      experience,
    });

    delete otpStore[email]; // remove OTP once verified

    res.json({ msg: "User registered successfully", user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};























export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, "name email role skills experience");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch users" });
  }
};