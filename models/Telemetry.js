const mongoose = require("mongoose");

const telemetrySchema = new mongoose.Schema({
    busNumber: {
        type: String,
        required: true
    },

    latitude: {
        type: Number,
        required: true
    },

    longitude: {
        type: Number,
        required: true
    },

    speed: {
        type: Number,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    recordedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Telemetry", telemetrySchema);