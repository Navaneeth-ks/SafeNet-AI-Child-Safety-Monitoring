
const express = require("express");
const router = express.Router();

let alerts = [];

router.get("/", (req, res) => {
  res.json({
    success: true,
    count: alerts.length,
    alerts
  });
});

router.post("/", (req, res) => {
  const { type, message, deviceId, location } = req.body;

  if (!type || !message) {
    return res.status(400).json({
      success: false,
      message: "Alert type and message are required"
    });
  }

  const alert = {
    id: Date.now().toString(),
    type,
    message,
    deviceId: deviceId || "SafeNet-ESP32",
    location: location || null,
    timestamp: new Date().toISOString()
  };

  alerts.unshift(alert);
  alerts = alerts.slice(0, 100);

  res.status(201).json({
    success: true,
    message: "Safety alert created",
    alert
  });
});

module.exports = router;
