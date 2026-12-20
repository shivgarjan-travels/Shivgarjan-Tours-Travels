
// Get Booking Form Elements
const bookingForm = document.getElementById("bookingForm");
const travelDate = document.getElementById("travelDate");

// Set minimum travel date to today
const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

travelDate.min = localDate;

// Handle Booking Form Submission
bookingForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Get Customer Details
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const vehicle = document.getElementById("vehicle").value;
    const pickup = document.getElementById("pickup").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const date = travelDate.value;
    const message = document.getElementById("message").value.trim();

    // Validate Mobile Number
    const mobilePattern = /^[6-9][0-9]{9}$/;

    if (!mobilePattern.test(phone)) {
        alert("Please enter a valid 10 digit Indian mobile number.");
        return;
    }

    // Validate Travel Date
    if (!date || date < localDate) {
        alert("Please select today or a future travel date.");
        return;
    }

    // Prepare Booking Data for Backend
    const bookingData = {
        customerName: name,
        customerPhone: phone,
        vehicle: vehicle,
        pickup: pickup,
        destination: destination,
        travelDate: date,
        message: message
    };

    // Prepare WhatsApp Message
    const bookingMessage =
        "New Booking Request - Shivgarjan Tours & Travels\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Vehicle: " + vehicle + "\n" +
        "Pickup: " + pickup + "\n" +
        "Destination: " + destination + "\n" +
        "Travel Date: " + date + "\n" +
        "Message: " + (message || "No additional message");

    const whatsappURL =
        "https://wa.me/918855090836?text=" +
        encodeURIComponent(bookingMessage);

    // Open blank tab to avoid popup blocking
    const whatsappWindow = window.open("", "_blank");

    try {

        // Send Booking Data to Live Render Backend
        const response = await fetch(
            "https://shivgarjan-backend-api.onrender.com/api/bookings",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            }
        );

        if (!response.ok) {
            throw new Error("Booking could not be saved.");
        }

        // Booking Saved Successfully
        alert("Booking saved successfully!");

        // Open WhatsApp
        if (whatsappWindow) {
            whatsappWindow.location.href = whatsappURL;
        } else {
            window.location.href = whatsappURL;
        }

        // Reset Form
        bookingForm.reset();

        // Reset minimum date
        travelDate.min = localDate;

    } catch (error) {

        if (whatsappWindow) {
            whatsappWindow.close();
        }

        console.error("Booking Error:", error);

        alert("Booking failed! Please check your backend connection and try again.");

    }

});
