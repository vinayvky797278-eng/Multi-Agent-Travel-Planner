const express = require("express");

const travelManager = require("../agents/travelManager");

const router = express.Router();

router.post("/plan", async (req, res) => {
  try {
    const { request } = req.body;

    if (!request) {
      return res.status(400).json({
        error: "Travel request is required",
      });
    }

    const tripPlan = await travelManager(request);

    res.json({
      success: true,
      tripPlan,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: "Failed to create trip plan",
    });
  }
});

module.exports = router;