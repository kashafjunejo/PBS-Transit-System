
const BASE_URL = "https://pbs-transit-system.vercel.app";
const API_URL = `${BASE_URL}/api`;


// ==============================
// SHOW DIFFERENT PAGES
// ==============================

function showPage(pageId, clickedLink) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";

    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.remove("active");
    });

    clickedLink.classList.add("active");

    if (pageId === "buses") loadBuses();
    if (pageId === "routes") loadRoutes();
    if (pageId === "passengers") loadPassengers();
    if (pageId === "trips") loadTrips();

    if (pageId === "fares") {
        loadTrips();
        loadFares();
    }

    if (pageId === "telemetry") loadTelemetry();

    if (pageId === "dashboard") {
        loadDashboard();
        loadDashboardDetails();
    }
}


// ==============================
// DASHBOARD STATISTICS
// ==============================

async function loadDashboard() {
    try {
        const response = await fetch(`${API_URL}/reports/summary`);
        const data = await response.json();

        if (!data.success) {
            throw new Error("Could not load dashboard data");
        }

        const stats = data.statistics;

        document.getElementById("totalBuses").textContent = stats.totalBuses;
        document.getElementById("totalRoutes").textContent = stats.totalRoutes;
        document.getElementById("totalPassengers").textContent = stats.totalPassengers;
        document.getElementById("totalTrips").textContent = stats.totalTrips;
        document.getElementById("totalFare").textContent = "PKR " + stats.totalFareCollected;
        document.getElementById("totalTelemetry").textContent = stats.totalTelemetry;

    } catch (error) {
        console.log("Dashboard Error:", error.message);
    }
}


// ==============================
// DASHBOARD RECENT ACTIVITY
// ==============================

async function loadDashboardDetails() {

    // Check backend connection
    try {
        const response = await fetch(BASE_URL);

        const status = document.getElementById("systemStatus");

        if (response.ok) {
            status.textContent = "Connected - PBS Backend is running successfully.";
        } else {
            status.textContent = "Backend connection problem.";
        }

    } catch (error) {
        document.getElementById("systemStatus").textContent =
            "Disconnected - Please check your backend connection.";
    }


    // Load recent buses
    try {
        const response = await fetch(`${API_URL}/buses`);
        const buses = await response.json();

        const tableBody = document.getElementById("recentBusTableBody");
        tableBody.innerHTML = "";

        buses.slice(-5).reverse().forEach(bus => {
            const row = document.createElement("tr");

            [bus.busNumber, bus.registrationNumber, bus.status].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "N/A";
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Recent Bus Error:", error.message);
    }


    // Load latest GPS activity
    try {
        const response = await fetch(`${API_URL}/telemetry`);
        const records = await response.json();

        const tableBody = document.getElementById("recentGpsTableBody");
        tableBody.innerHTML = "";

        records.slice(0, 5).forEach(record => {
            const row = document.createElement("tr");

            [
                record.busNumber,
                record.location,
                record.speed + " KM/H"
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "N/A";
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Recent GPS Error:", error.message);
    }


    // Load recent fare transactions
    try {
        const response = await fetch(`${API_URL}/fares`);
        const transactions = await response.json();

        const tableBody = document.getElementById("recentFareTableBody");
        tableBody.innerHTML = "";

        transactions.slice(-5).reverse().forEach(transaction => {
            const row = document.createElement("tr");

            [
                transaction.passengerName,
                "PKR " + transaction.fareAmount,
                transaction.paymentStatus
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "N/A";
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Recent Fare Error:", error.message);
    }
}


// ==============================
// ADD NEW BUS
// ==============================

document.getElementById("busForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const busData = {
        busNumber: document.getElementById("busNumber").value,
        registrationNumber: document.getElementById("registrationNumber").value,
        route: document.getElementById("busRoute").value,
        capacity: Number(document.getElementById("capacity").value),
        status: document.getElementById("busStatus").value
    };

    try {
        const response = await fetch(`${API_URL}/buses`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(busData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add bus");
        }

        alert("Bus added successfully!");

        document.getElementById("busForm").reset();

        loadBuses();
        loadDashboard();
        loadDashboardDetails();

    } catch (error) {
        alert(error.message);
    }
});


// LOAD ALL BUSES

async function loadBuses() {
    try {
        const response = await fetch(`${API_URL}/buses`);
        const buses = await response.json();

        const tableBody = document.getElementById("busTableBody");
        tableBody.innerHTML = "";

        buses.forEach(bus => {
            const row = document.createElement("tr");

            [
                bus.busNumber,
                bus.registrationNumber,
                bus.route,
                bus.capacity,
                bus.status
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Bus Loading Error:", error.message);
    }
}


// ==============================
// ADD NEW ROUTE
// ==============================

document.getElementById("routeForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const routeData = {
        routeNumber: document.getElementById("routeNumber").value,
        startLocation: document.getElementById("startLocation").value,
        endLocation: document.getElementById("endLocation").value,
        distance: Number(document.getElementById("distance").value),
        fare: Number(document.getElementById("routeFare").value),
        status: document.getElementById("routeStatus").value
    };

    try {
        const response = await fetch(`${API_URL}/routes`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(routeData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add route");
        }

        alert("Route added successfully!");

        document.getElementById("routeForm").reset();

        loadRoutes();
        loadDashboard();

    } catch (error) {
        alert(error.message);
    }
});


// LOAD ALL ROUTES

async function loadRoutes() {
    try {
        const response = await fetch(`${API_URL}/routes`);
        const routes = await response.json();

        const tableBody = document.getElementById("routeTableBody");
        tableBody.innerHTML = "";

        routes.forEach(route => {
            const row = document.createElement("tr");

            [
                route.routeNumber,
                route.startLocation,
                route.endLocation,
                route.distance,
                route.fare,
                route.status
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Route Loading Error:", error.message);
    }
}


// ==============================
// ADD NEW PASSENGER
// ==============================

document.getElementById("passengerForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const passengerData = {
        passengerName: document.getElementById("passengerName").value,
        cnic: document.getElementById("cnic").value,
        phoneNumber: document.getElementById("phoneNumber").value,
        passengerType: document.getElementById("passengerType").value
    };

    try {
        const response = await fetch(`${API_URL}/passengers`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(passengerData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add passenger");
        }

        alert("Passenger added successfully!");

        document.getElementById("passengerForm").reset();

        loadPassengers();
        loadDashboard();

    } catch (error) {
        alert(error.message);
    }
});


// LOAD ALL PASSENGERS

async function loadPassengers() {
    try {
        const response = await fetch(`${API_URL}/passengers`);
        const passengers = await response.json();

        const tableBody = document.getElementById("passengerTableBody");
        tableBody.innerHTML = "";

        passengers.forEach(passenger => {
            const row = document.createElement("tr");

            [
                passenger.passengerName,
                passenger.cnic,
                passenger.phoneNumber,
                passenger.passengerType
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Passenger Loading Error:", error.message);
    }
}


// ==============================
// ADD NEW TRIP
// ==============================

document.getElementById("tripForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const tripData = {
        busNumber: document.getElementById("tripBusNumber").value,
        routeNumber: document.getElementById("tripRouteNumber").value,
        tripDate: document.getElementById("tripDate").value,
        departureTime: document.getElementById("departureTime").value,
        arrivalTime: document.getElementById("arrivalTime").value,
        status: document.getElementById("tripStatus").value
    };

    try {
        const response = await fetch(`${API_URL}/trips`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tripData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add trip");
        }

        alert("Trip added successfully!");

        document.getElementById("tripForm").reset();

        loadTrips();
        loadDashboard();

    } catch (error) {
        alert(error.message);
    }
});


// LOAD ALL TRIPS AND FARE DROPDOWN

async function loadTrips() {
    try {
        const response = await fetch(`${API_URL}/trips`);

        if (!response.ok) {
            throw new Error("Unable to load trips");
        }

        const trips = await response.json();

        const tableBody = document.getElementById("tripTableBody");
        tableBody.innerHTML = "";

        const tripDropdown = document.getElementById("fareTripId");
        const previousValue = tripDropdown.value;

        tripDropdown.innerHTML = '<option value="">Select an existing trip</option>';

        trips.forEach(trip => {
            const row = document.createElement("tr");

            [
                trip.busNumber,
                trip.routeNumber,
                new Date(trip.tripDate).toLocaleDateString(),
                trip.departureTime,
                trip.arrivalTime,
                trip.status
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);

            const option = document.createElement("option");
            option.value = trip._id;
            option.textContent = `${trip.busNumber} - ${trip.routeNumber} - ${new Date(trip.tripDate).toLocaleDateString()}`;

            tripDropdown.appendChild(option);
        });

        if (previousValue && trips.some(trip => trip._id === previousValue)) {
            tripDropdown.value = previousValue;
        }

    } catch (error) {
        console.log("Trip Loading Error:", error.message);
    }
}


// ==============================
// ADD NEW FARE TRANSACTION
// ==============================

document.getElementById("fareForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const fareData = {
        passengerName: document.getElementById("farePassengerName").value,
        tripId: document.getElementById("fareTripId").value,
        fareAmount: Number(document.getElementById("fareAmount").value),
        paymentMethod: document.getElementById("paymentMethod").value,
        paymentStatus: document.getElementById("paymentStatus").value
    };

    try {
        const response = await fetch(`${API_URL}/fares`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(fareData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add fare transaction");
        }

        alert("Fare transaction added successfully!");

        document.getElementById("fareForm").reset();

        loadFares();
        loadDashboard();
        loadDashboardDetails();

    } catch (error) {
        alert(error.message);
    }
});


// LOAD ALL FARE TRANSACTIONS

async function loadFares() {
    try {
        const response = await fetch(`${API_URL}/fares`);

        if (!response.ok) {
            throw new Error("Unable to load fare transactions");
        }

        const transactions = await response.json();

        const tableBody = document.getElementById("fareTableBody");
        tableBody.innerHTML = "";

        transactions.forEach(transaction => {
            const row = document.createElement("tr");

            [
                transaction.passengerName,
                transaction.tripId,
                "PKR " + transaction.fareAmount,
                transaction.paymentMethod,
                transaction.paymentStatus
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Fare Loading Error:", error.message);
    }
}


// ==============================
// ADD NEW GPS TELEMETRY
// ==============================

document.getElementById("telemetryForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const telemetryData = {
        busNumber: document.getElementById("telemetryBusNumber").value,
        latitude: Number(document.getElementById("latitude").value),
        longitude: Number(document.getElementById("longitude").value),
        speed: Number(document.getElementById("speed").value),
        location: document.getElementById("gpsLocation").value
    };

    try {
        const response = await fetch(`${API_URL}/telemetry`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(telemetryData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to record telemetry");
        }

        alert("GPS telemetry recorded successfully!");

        document.getElementById("telemetryForm").reset();

        loadTelemetry();
        loadDashboard();
        loadDashboardDetails();

    } catch (error) {
        alert(error.message);
    }
});


// LOAD ALL GPS TELEMETRY RECORDS

async function loadTelemetry() {
    try {
        const response = await fetch(`${API_URL}/telemetry`);

        if (!response.ok) {
            throw new Error("Unable to load telemetry records");
        }

        const records = await response.json();

        const tableBody = document.getElementById("telemetryTableBody");
        tableBody.innerHTML = "";

        records.forEach(record => {
            const row = document.createElement("tr");

            [
                record.busNumber,
                record.latitude,
                record.longitude,
                record.speed,
                record.location
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.log("Telemetry Loading Error:", error.message);
    }
}


// ==============================
// LOAD DASHBOARD WHEN WEBSITE OPENS
// ==============================

loadDashboard();
loadDashboardDetails();
