
const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema({
    passengerName: {
        type: String,
        required: true
    },

    cnic: {
        type: String,
        required: true,
        unique: true
    },

    phoneNumber: {
        type: String,
        required: true
    },

    passengerType: {
        type: String,
        enum: ["Regular", "Student", "Senior Citizen"],
        default: "Regular"
    }
});

module.exports = mongoose.model("Passenger", passengerSchema);
