require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");

const Contact = require("./models/Contact");
const Booking = require("./models/Booking");
const PageContent = require("./models/PageContent"); // ✅ ADD THIS

const app = express();

/* Middlewares */
app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB Error ❌", err));

/* ================= AUTH ROUTES ================= */
app.use("/api/auth", require("./Routes/auth.routes"));

/* ================= BOOKINGS ROUTES ================= */

app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

app.post("/api/bookings", async (req, res) => {
  try {
    await Booking.create(req.body);
    res.status(201).json({ message: "Booking saved ✅" });
  } catch (err) {
    res.status(500).json({ message: "Booking failed ❌" });
  }
});

app.put("/api/bookings/:id", async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch {
    res.status(500).json({ message: "Update failed" });
  }
});

app.delete("/api/bookings/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted ✅" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

/* ================= CONTACT ROUTE ================= */

app.post("/api/contact", async (req, res) => {
  try {
    await Contact.create(req.body);
    res.status(201).json({ message: "Contact saved ✅" });
  } catch {
    res.status(500).json({ message: "Server error ❌" });
  }
});

/* ================= PUBLIC CMS ROUTE ================= */
/* 👇 THIS IS FOR FRONTEND WEBSITE */

app.get("/api/content/:page", async (req, res) => {
  try {
    const content = await PageContent.findOne({
      page: req.params.page,
    });

    if (!content) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.json(content);
  } catch (err) {
    res.status(500).json({ message: "Error fetching page content" });
  }
});

/* ================= ADMIN DASHBOARD API ================= */

app.get("/api/admin/dashboard", async (req, res) => {
  try {
    const bookings = await Booking.countDocuments();
    const messages = await Contact.countDocuments();

    res.json({
      bookings,
      messages,
    });
  } catch (err) {
    res.status(500).json({ message: "Dashboard data error" });
  }
});

/* ================= ADMIN ROUTES ================= */

app.use("/api/admin", require("./Routes/admin.routes"));

/* ================= SERVER START ================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});