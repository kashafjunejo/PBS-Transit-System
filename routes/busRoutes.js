
const express = require("express");
const router = express.Router();

const Bus = require("../models/Bus");

// Add a new bus
router.post("/", async (req, res) => {
    try {
        const newBus = new Bus(req.body);
        await newBus.save();

        res.status(201).json({
            success: true,
            message: "Bus added successfully!",
            bus: newBus
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all buses
router.get("/", async (req, res) => {
    try {
        const buses = await Bus.find();
        res.json(buses);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
