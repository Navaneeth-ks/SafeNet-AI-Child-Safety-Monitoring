
const express = require("express");
const router = express.Router();

let latestTelemetry = null;

router.post("/", (req, res) => {
  const {
    deviceId,
    activity,
    zone,
    fallDetected,
    location
  } = req.body;

  latestTelemetry = {
    deviceId: deviceId || "SafeNet-ESP32",
    activity: activity || "unknown",
    zone: zone || "safe",
    fallDetected: Boolean(fallDetected),
    location: location || null,
    timestamp: new Date().toISOString()
  };

  res.status(201).json({
    success: true,
    message: "Telemetry received successfully",
    data: latestTelemetry
  });
});

router.get("/", (req, res) => {
  res.json({
    success: true,
    data: latestTelemetry
  });
});

module.exports = router;
