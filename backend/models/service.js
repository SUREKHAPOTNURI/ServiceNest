const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  title: String,      // Birthday / Beauty / Home Design
  category: String,
  price: Number,
  description: String
});

module.exports = mongoose.model("Service", serviceSchema);