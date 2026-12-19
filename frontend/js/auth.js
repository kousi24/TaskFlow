const AUTH_API_URL = "http://127.0.0.1:5000";

// LOGIN
document.getElementById("loginForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${AUTH_API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (response.ok) {
            localStorage.setItem("taskflowUser", JSON.stringify(result.user));
            alert("Login successful!");
            window.location.href = "index.html";
        } else {
            alert(result.error);
        }

    } catch (error) {
        alert("Unable to connect to server.");
    }
});

// SIGNUP
document.getElementById("signupForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${AUTH_API_URL}/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, email, password })
        });

        const result = await response.json();

        if (response.ok) {
            alert("Signup successful! Please login.");
            window.location.href = "login.html";
        } else {
            alert(result.error);
        }

    } catch (error) {
        alert("Unable to connect to server.");
    }
});

// DISPLAY USERNAME ON DASHBOARD
const storedUser = localStorage.getItem("taskflowUser");

if (storedUser && storedUser !== "undefined") {
    const user = JSON.parse(storedUser);
    const userName = document.getElementById("userName");

    if (user && userName) {
        userName.textContent = "Welcome, " + user.username + " 👋";
    }
}