const mongoose = require("mongoose");

const pageContentSchema = new mongoose.Schema(
  {
    page: { type: String, required: true, unique: true },

    heroTitle: String,
    heroSubtitle: String,

    welcomeTitle: String,
    welcomeText: String,

    maldivesTitle: String,
    maldivesText: String,

    therapyTitle: String,
    therapyText: String,

    director1Quote: String,
    director2Quote: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("PageContent", pageContentSchema);