// routes/aiRoutes.js
// Idhu Node backend-la irundhu Python FastAPI AI service-a call panra proxy route
const express = require("express");
const axios = require("axios");
const router = express.Router();

// @route GET /api/ai/recommend/:productId
router.get("/recommend/:productId", async (req, res) => {
  try {
    const aiUrl = `${process.env.AI_SERVICE_URL}/recommend/${req.params.productId}`;
    const response = await axios.get(aiUrl);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "AI service error", error: error.message });
  }
});

// @route GET /api/ai/search?q=keyword
router.get("/search", async (req, res) => {
  try {
    const aiUrl = `${process.env.AI_SERVICE_URL}/search`;
    const response = await axios.get(aiUrl, { params: { q: req.query.q } });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "AI service error", error: error.message });
  }
});

module.exports = router;
