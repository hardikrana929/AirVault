const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

router.get("/", (req, res) => {
    const databaseConnected =
        mongoose.connection.readyState === 1;

    res.status(databaseConnected ? 200 : 503).json({
        success: databaseConnected,
        message: databaseConnected
            ? "AirVault API is running"
            : "Database connection unavailable",
        server: "Running",
        database: databaseConnected ? "Connected" : "Disconnected",
        timestamp: new Date().toISOString(),
    });
});

module.exports = router;