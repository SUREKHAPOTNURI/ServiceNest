const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    provider: { type: String, required: true, trim: true },
    providerPhone: { type: String, default: "" },
    providerEmail: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ["confirmed", "completed", "cancelled"], default: "confirmed" },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);