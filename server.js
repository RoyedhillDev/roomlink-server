require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const roomRoutes = require('./routes/roomRoutes');
const app = express();

// Allow requests from localhost:3000
app.use(cors({
  origin: 'http://localhost:3000'
}));

// Routes
app.use('/api/rooms', roomRoutes);
app.use("/uploads", express.static("uploads"));

app.use(cors());
app.use(express.json());


// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));
console.log('MongoDB URI:', process.env.MONGODB_URI);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
