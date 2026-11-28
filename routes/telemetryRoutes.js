const express = require("express");
const router = express.Router();

const Telemetry = require("../models/Telemetry");

// Add bus telemetry
router.post("/", async (req, res) => {
    try {
        const newTelemetry = new Telemetry(req.body);
        await newTelemetry.save();

        res.status(201).json({
            success: true,
            message: "Telemetry recorded successfully!",
            telemetry: newTelemetry
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all telemetry records
router.get("/", async (req, res) => {
    try {
        const records = await Telemetry.find().sort({ recordedAt: -1 });

        res.json(records);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;