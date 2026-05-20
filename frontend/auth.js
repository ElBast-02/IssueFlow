const API_URL = "http://localhost:3000/api";

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

if (registerForm) {
  registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (username.length < 3) {
      message.textContent = "Username must be at least 3 characters.";
      return;
    }

    if (!email.includes("@")) {
      message.textContent = "Enter a valid email.";
      return;
    }

    if (password.length < 6) {
      message.textContent = "Password must be at least 6 characters.";
      return;
    }

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        message.textContent = data.message;
        return;
      }

      message.textContent = "Registration successful. You can now login.";

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1000);
    } catch (error) {
      message.textContent = "Could not connect to server.";
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email.includes("@")) {
      message.textContent = "Enter a valid email.";
      return;
    }

    if (!password) {
      message.textContent = "Password is required.";
      return;
    }

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        message.textContent = data.message;
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.user.username);

      window.location.href = "dashboard.html";
    } catch (error) {
      message.textContent = "Could not connect to server.";
    }
  });
}