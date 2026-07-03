const express = require("express");
const axios = require("axios");
const log = require("../logging_middleware/logger");
require("dotenv").config();

const router = express.Router();

let notifications = [];

router.get("/notifications", async (req, res) => {
  try {
    
    log("backend", "info", "controller", "Notification request started");

    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
        },
      }
    );
    

    notifications = response.data.notifications;
    log("backend", "info", "controller", "Notifications fetched");

    const priority = {
      Placement: 1,
      Event: 2,
      Result: 3,
    };

    const topNotifications = notifications
      .sort((a, b) => {
        const priorityA = priority[a.Type] || 4;
        const priorityB = priority[b.Type] || 4;

        if (priorityA !== priorityB) {
          return priorityA - priorityB;
        }

        return new Date(b.Timestamp) - new Date(a.Timestamp);
      })
      .slice(0, 10);

    log("backend", "info", "controller", "Notifications sorted");

    res.json({
      notifications: topNotifications,
    });
  } catch (error) {
    console.log("Notification API error:", error.response?.data || error.message);
    log("backend", "error", "controller", "Failed to fetch notifications");

    res.status(500).json({
      error: "Failed to fetch notifications",
      details: error.response?.data || error.message,
    });
  }
});

module.exports = router;
