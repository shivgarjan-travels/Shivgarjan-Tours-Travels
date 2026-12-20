
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    message.style.color = "blue";
    message.textContent = "Please wait...";

    try {
        const response = await fetch(
            "https://shivgarjan-backend-api.onrender.com/api/admin/login",
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            }
        );

        const result = await response.text();

        if (response.ok) {
            message.style.color = "green";
            message.textContent = "Login Successful!";

            sessionStorage.setItem("adminLoggedIn", "true");

            setTimeout(function() {
                window.location.href = "admin.html";
            }, 1000);

        } else {
            message.style.color = "red";
            message.textContent = result;
        }

    } catch (error) {
        console.error("Login Error:", error);

        message.style.color = "red";
        message.textContent = "Backend connection failed!";
    }
});
