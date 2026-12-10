
const express = require("express");
const cors = require("cors");
const http = require("http");
const WebSocket = require("ws");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(cors());
app.use(express.json());

let latestTelemetry = {
  deviceId: "SafeNet-ESP32",
  activity: "normal",
  zone: "safe",
  fallDetected: false,
  timestamp: new Date().toISOString()
};

let alerts = [];

function broadcast(data) {
  const message = JSON.stringify(data);

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

app.get("/", (req, res) => {
  res.json({
    project: "SafeNet",
    status: "running",
    message: "Child Safety Monitoring API"
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.get("/api/telemetry", (req, res) => {
  res.json(latestTelemetry);
});

app.post("/api/telemetry", (req, res) => {
  latestTelemetry = {
    ...latestTelemetry,
    ...req.body,
    timestamp: new Date().toISOString()
  };

  const alert = {
    type: "SAFETY_EVENT",
    data: latestTelemetry
  };

  alerts.push(alert);
  broadcast(alert);

  res.status(201).json({
    message: "Telemetry received",
    telemetry: latestTelemetry
  });
});

app.get("/api/alerts", (req, res) => {
  res.json(alerts);
});

wss.on("connection", (ws) => {
  ws.send(JSON.stringify({
    type: "CONNECTED",
    data: latestTelemetry
  }));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`SafeNet server running on port ${PORT}`);
});
