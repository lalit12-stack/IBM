const express = require("express");
const router = express.Router();
const PageContent = require("../models/PageContent");

/* GET page content */
router.get("/content/:page", async (req, res) => {
  try {
    const content = await PageContent.findOne({
      page: req.params.page,
    });

    res.json(content);
  } catch (err) {
    res.status(500).json({ message: "Error fetching content" });
  }
});

/* SAVE or UPDATE page content */

/* SAVE or UPDATE page content */
router.post("/content", async (req, res) => {
  try {
    const { page, ...contentData } = req.body;

    const updated = await PageContent.findOneAndUpdate(
      { page },
      { ...contentData },
      { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error saving content", error: err.message });
  }
});

module.exports = router;