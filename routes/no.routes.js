const express = require("express");
const router = express.Router();
const reasons = require("../reasons_v2.json");

// GET /no?type=funny|polite|harsh
router.get("/no", (req, res) => {
  const type = req.query.type;

  let pool = reasons;

  if (type) {
    pool = reasons.filter(r => r.type === type);
    if (pool.length === 0) {
      return res.status(400).json({
        error: "Invalid type. Use funny, polite, or harsh."
      });
    }
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  res.json({ reason: pool[randomIndex].text });
});

// Health check
router.get("/health", (req, res) => {
  res.status(200).json({ status: "UP" });
});

module.exports = router;
