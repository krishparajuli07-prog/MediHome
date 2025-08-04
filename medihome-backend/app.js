// app.js
const path = require("path");
require("dotenv").config({
  path: process.env.NODE_ENV === "test"
    ? path.resolve(__dirname, "test.env")
    : path.resolve(__dirname, ".env")
});

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const bookingRoutes = require("./routes/bookings");
const serviceRoutes = require("./routes/services");
const notificationRoutes = require("./routes/notifications");
const feedbackRoutes = require("./routes/feedback");

const app = express();
app.use(cors());
app.use(express.json());

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/feedback", feedbackRoutes);

app.get("/", (req, res) => {
  res.send("MediHome API Running");
});

// Don't start server in test mode
if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
