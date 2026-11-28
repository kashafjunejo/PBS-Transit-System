const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
    busNumber: {
        type: String,
        required: true
    },

    routeNumber: {
        type: String,
        required: true
    },

    tripDate: {
        type: Date,
        required: true
    },

    departureTime: {
        type: String,
        required: true
    },

    arrivalTime: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Scheduled", "Ongoing", "Completed", "Cancelled"],
        default: "Scheduled"
    }
});

module.exports = mongoose.model("Trip", tripSchema);