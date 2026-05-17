const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/bookingDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Schema & Model
const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  destination: String,
  date: String,
  students: String,
});

const Booking = mongoose.model("Booking", bookingSchema);

// --- ROUTES ---

// 1. ახალი ბუქინგის დამატება
app.post("/bookings", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ success: true, message: "Booking saved" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. ყველა ბუქინგის წამოღება (ეს არის ის, რასაც ადმინ პანელი იყენებს)
app.get("/api/admin/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "მონაცემების წამოღება ვერ მოხერხდა" });
  }
});

// 3. წაშლის ფუნქცია (ადმინისთვის)
app.delete("/api/admin/bookings/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "წარმატებით წაიშალა" });
  } catch (error) {
    res.status(500).json({ error: "წაშლა ვერ მოხერხდა" });
  }
});

// Server Start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});