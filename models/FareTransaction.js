const mongoose = require("mongoose");

const fareTransactionSchema = new mongoose.Schema({
    passengerName: {
        type: String,
        required: true
    },

    tripId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Trip",
        required: true
    },

    fareAmount: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        enum: ["Cash", "Card", "Mobile Wallet"],
        required: true
    },

    paymentStatus: {
        type: String,
        enum: ["Paid", "Pending"],
        default: "Paid"
    },

    transactionDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("FareTransaction", fareTransactionSchema);