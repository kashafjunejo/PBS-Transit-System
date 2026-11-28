
const express = require("express");
const router = express.Router();

const Passenger = require("../models/Passenger");

// Add a new passenger
router.post("/", async (req, res) => {
    try {
        const newPassenger = new Passenger(req.body);
        await newPassenger.save();

        res.status(201).json({
            success: true,
            message: "Passenger added successfully!",
            passenger: newPassenger
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all passengers
router.get("/", async (req, res) => {
    try {
        const passengers = await Passenger.find();
        res.json(passengers);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
