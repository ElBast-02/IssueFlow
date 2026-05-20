const authService = require("../services/authService");

async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    const user = await authService.registerUser(username, email, password);

    res.status(201).json({
      message: "User registered successfully.",
      user
    });
  } catch (error) {
    res.status(error.status || 500).json({
      message: error.message || "Server error."
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const result = await authService.loginUser(email, password);

    res.status(200).json({
      message: "Login successful.",
      token: result.token,
      user: result.user
    });
  } catch (error) {
    res.status(error.status || 500).json({
      message: error.message || "Server error."
    });
  }
}

module.exports = {
  register,
  login
};