const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 1. MongoDB-სთან კავშირი (bookingDB ბაზა)
mongoose.connect("mongodb://127.0.0.1:27017/bookingDB")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// 2. Booking სქემა და მოდელი
const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  destination: String,
  date: String,
  students: Number,
  createdAt: { type: Date, default: Date.now }
});

// თუ მოდელი უკვე არსებობს, გამოიყენებს მას, თუ არა - შექმნის
const Booking = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);

// --- ROUTES ---

// მთავარი გვერდი შესამოწმებლად
app.get('/', (req, res) => {
  res.json({ message: 'School Trip Backend is running!' });
});

// 3. ყველა ჯავშნის წამოღება (ადმინ პანელისთვის)
app.get('/api/admin/bookings', async (req, res) => {
  try {
    const allBookings = await Booking.find().sort({ createdAt: -1 }); // უახლესი პირველი გამოჩნდება
    res.status(200).json(allBookings);
  } catch (error) {
    res.status(500).json({ message: "მონაცემების წამოღება ვერ მოხერხდა" });
  }
});

// 4. ახალი ჯავშნის დამატება (ფრონტის ფორმიდან)
app.post('/bookings', async (req, res) => {
  try {
    const { name, email, destination, date, students } = req.body;
    
    const newBooking = new Booking({
      name,
      email,
      destination,
      date,
      students: Number(students)
    });

    await newBooking.save();
    res.status(201).json({ success: true, message: "Booking saved successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 5. ჯავშნის წაშლა (ადმინისთვის)
app.delete('/api/admin/bookings/:id', async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "ჯავშანი წარმატებით წაიშალა" });
  } catch (error) {
    res.status(500).json({ error: "წაშლა ვერ მოხერხდა" });
  }
});

// 6. სერვერის ჩართვა
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});