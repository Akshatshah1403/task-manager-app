const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// 🔹 Connect to MongoDB
connectDB();

// 🔹 Middleware
app.use(cors());
app.use(express.json());

// 🔹 Base test route
app.get("/", (req, res) => {
  res.send("Backend API running");
});

// 🔹 Auth routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));


// 🔹 Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
