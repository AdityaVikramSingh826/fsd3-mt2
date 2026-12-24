const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Complaint routes
app.use("/api/complaints", require("./routes/complaint.routes"));

// Dashboard routes
app.use("/api/dashboard", require("./routes/dashboard.routes"));

app.get("/", (req, res) => {
  res.send("Campus Complaint Management API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
