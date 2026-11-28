
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const busRoutes = require("./routes/busRoutes");
const routeRoutes = require("./routes/routeRoutes");
const passengerRoutes = require("./routes/passengerRoutes");
const tripRoutes = require("./routes/tripRoutes");
const fareRoutes = require("./routes/fareRoutes");
const telemetryRoutes = require("./routes/telemetryRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Connect APIs
app.use("/api/buses", busRoutes);
app.use("/api/routes", routeRoutes);
app.use("/api/passengers", passengerRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/fares", fareRoutes);
app.use("/api/telemetry", telemetryRoutes);
app.use("/api/reports", reportRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("PBS Transit System Backend is Running!");
});

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });

// Test database route
app.get("/test-db", (req, res) => {
    res.json({
        success: true,
        message: "PBS Database is Connected!"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
