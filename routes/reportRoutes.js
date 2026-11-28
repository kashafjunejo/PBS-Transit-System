const express = require("express");
const router = express.Router();

const Bus = require("../models/Bus");
const Route = require("../models/Route");
const Passenger = require("../models/Passenger");
const Trip = require("../models/Trip");
const FareTransaction = require("../models/FareTransaction");
const Telemetry = require("../models/Telemetry");

// Get project statistics
router.get("/summary", async (req, res) => {
    try {
        const totalBuses = await Bus.countDocuments();
        const totalRoutes = await Route.countDocuments();
        const totalPassengers = await Passenger.countDocuments();
        const totalTrips = await Trip.countDocuments();
        const totalTelemetry = await Telemetry.countDocuments();

        const fareData = await FareTransaction.aggregate([
            { $match: { paymentStatus: "Paid" } },
            {
                $group: {
                    _id: null,
                    totalFare: { $sum: "$fareAmount" }
                }
            }
        ]);

        const totalFareCollected =
            fareData.length > 0 ? fareData[0].totalFare : 0;

        res.json({
            success: true,
            statistics: {
                totalBuses,
                totalRoutes,
                totalPassengers,
                totalTrips,
                totalTelemetry,
                totalFareCollected
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;