const express = require("express");
const router = express.Router();

const Trip = require("../models/Trip");

// Add a new trip
router.post("/", async (req, res) => {
    try {
        const newTrip = new Trip(req.body);
        await newTrip.save();

        res.status(201).json({
            success: true,
            message: "Trip added successfully!",
            trip: newTrip
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all trips
router.get("/", async (req, res) => {
    try {
        const trips = await Trip.find();
        res.json(trips);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;