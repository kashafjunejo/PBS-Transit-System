
const mongoose = require("mongoose");

const routeSchema = new mongoose.Schema({
    routeNumber: {
        type: String,
        required: true,
        unique: true
    },

    startLocation: {
        type: String,
        required: true
    },

    endLocation: {
        type: String,
        required: true
    },

    distance: {
        type: Number,
        required: true
    },

    fare: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    }
});

module.exports = mongoose.model("Route", routeSchema);
