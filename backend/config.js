
require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
  ALERT_HISTORY_LIMIT: 100,
  INACTIVITY_THRESHOLD: 300000,
  RESTRICTED_ZONE_ALERTS: true
};
