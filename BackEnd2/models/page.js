const mongoose = require("mongoose");

const pageSchema = new mongoose.Schema({
  page: { type: String, unique: true },
  title: String,
  description: String,
  image: String,
});

module.exports = mongoose.model("Page", pageSchema);