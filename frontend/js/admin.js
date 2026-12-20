
const API_URL = "https://shivgarjan-backend-api.onrender.com/api/bookings";
const ADMIN_API_URL = "https://shivgarjan-backend-api.onrender.com/api/admin";

// Check Admin Authentication using Server Session
async function checkAdminLogin() {
    try {
        const response = await fetch(
            `${ADMIN_API_URL}/test`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {
            window.location.href = "admin-login.html";
            return false;
        }

        return true;

    } catch (error) {
        console.error("Authentication Error:", error);
        alert("Backend connection failed!");
        return false;
    }
}

// Load All Bookings
async function loadBookings() {
    const tableBody = document.getElementById("bookingTableBody");

    try {
        const response = await fetch(API_URL, {
            method: "GET",
            credentials: "include"
        });

        if (response.status === 401 || response.status === 403) {
            window.location.href = "admin-login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("API Error: " + response.status);
        }

        const bookings = await response.json();

        document.getElementById("totalBookings").textContent =
            bookings.length;

        document.getElementById("pendingBookings").textContent =
            bookings.filter(b => b.status === "PENDING").length;

        document.getElementById("confirmedBookings").textContent =
            bookings.filter(b => b.status === "CONFIRMED").length;

        document.getElementById("rejectedBookings").textContent =
            bookings.filter(b => b.status === "REJECTED").length;

        tableBody.innerHTML = "";

        if (bookings.length === 0) {
            tableBody.innerHTML =
                '<tr><td colspan="9">No bookings available</td></tr>';
            return;
        }

        bookings.forEach(booking => {
            const row = document.createElement("tr");

            const values = [
                booking.id,
                booking.customerName,
                booking.customerPhone,
                booking.vehicle,
                booking.pickup,
                booking.destination,
                booking.travelDate,
                booking.status || "PENDING"
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            if (booking.status === "PENDING") {
                const confirmButton = document.createElement("button");
                confirmButton.textContent = "Confirm";
                confirmButton.onclick = () =>
                    updateBookingStatus(booking.id, "CONFIRMED");

                const rejectButton = document.createElement("button");
                rejectButton.textContent = "Reject";
                rejectButton.onclick = () =>
                    updateBookingStatus(booking.id, "REJECTED");

                actionCell.appendChild(confirmButton);
                actionCell.appendChild(rejectButton);
            } else {
                actionCell.textContent = "No Action";
            }

            row.appendChild(actionCell);
            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Admin Dashboard Error:", error);

        tableBody.innerHTML =
            '<tr><td colspan="9">Unable to load bookings: ' +
            error.message +
            '</td></tr>';
    }
}

// Confirm / Reject Booking
async function updateBookingStatus(id, status) {
    try {
        const response = await fetch(
            `${API_URL}/${id}/status?status=${status}`,
            {
                method: "PUT",
                credentials: "include"
            }
        );

        if (response.status === 401 || response.status === 403) {
            window.location.href = "admin-login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Status update failed");
        }

        alert("Booking " + status + " successfully!");
        await loadBookings();

    } catch (error) {
        console.error("Update Error:", error);
        alert("Unable to update booking status: " + error.message);
    }
}

// Start Dashboard only after Authentication
async function initializeDashboard() {
    const isAuthenticated = await checkAdminLogin();

    if (isAuthenticated) {
        await loadBookings();
    }
}

initializeDashboard();
