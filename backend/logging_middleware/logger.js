const axios = require("axios");
require("dotenv").config();

async function log(stack, level, packageName, message) {
  try {
    await axios.post(
      "http://20.207.132.231/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
        },
      }
    );
  } catch (error) {
    console.log("Logging failed:", error.message);
  }
}

module.exports = log;