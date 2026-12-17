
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
bookingForm.addEventListener("submit", function(event) {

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

    // Prepare WhatsApp Booking Message
    const bookingMessage =
        "New Booking Request - Shivgarjan Tours & Travels\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Vehicle: " + vehicle + "\n" +
        "Pickup: " + pickup + "\n" +
        "Destination: " + destination + "\n" +
        "Travel Date: " + date + "\n" +
        "Message: " + (message || "No additional message");

    // Open WhatsApp
    const whatsappURL =
        "https://wa.me/918855090836?text=" +
        encodeURIComponent(bookingMessage);

    window.open(whatsappURL, "_blank");

});
