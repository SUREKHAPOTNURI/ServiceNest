require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: "1mb" }));

mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bookingDB")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.error("MongoDB connection error:", error.message));

app.get("/", (_req, res) => {
  res.json({
    name: "ServiceNest API",
    status: "online",
    endpoints: ["/api/auth", "/api/bookings", "/api/services"],
  });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/services", require("./routes/serviceroutes"));
app.use("/api/users", require("./routes/userroutes"));

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({
    message: error.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`ServiceNest API running on http://localhost:${PORT}`);
});