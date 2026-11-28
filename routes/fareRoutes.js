const express = require("express");
const router = express.Router();

const FareTransaction = require("../models/FareTransaction");

// Add a new fare transaction
router.post("/", async (req, res) => {
    try {
        const newTransaction = new FareTransaction(req.body);
        await newTransaction.save();

        res.status(201).json({
            success: true,
            message: "Fare transaction added successfully!",
            transaction: newTransaction
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all fare transactions
router.get("/", async (req, res) => {
    try {
        const transactions = await FareTransaction.find();
        res.json(transactions);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;