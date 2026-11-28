
const express = require("express");
const router = express.Router();

const Route = require("../models/Route");

// Add a new route
router.post("/", async (req, res) => {
    try {
        const newRoute = new Route(req.body);
        await newRoute.save();

        res.status(201).json({
            success: true,
            message: "Route added successfully!",
            route: newRoute
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all routes
router.get("/", async (req, res) => {
    try {
        const routes = await Route.find();
        res.json(routes);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
