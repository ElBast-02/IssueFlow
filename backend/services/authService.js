const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

function validateRegisterInput(username, email, password) {
  if (!username || username.trim().length < 3) {
    return "Username must be at least 3 characters.";
  }

  if (!email || !email.includes("@")) {
    return "Valid email is required.";
  }

  if (!password || password.length < 6) {
    return "Password must be at least 6 characters.";
  }

  return null;
}

function validateLoginInput(email, password) {
  if (!email || !email.includes("@")) {
    return "Valid email is required.";
  }

  if (!password) {
    return "Password is required.";
  }

  return null;
}

function registerUser(username, email, password) {
  return new Promise((resolve, reject) => {
    const error = validateRegisterInput(username, email, password);

    if (error) {
      reject({ status: 400, message: error });
      return;
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    const createdAt = new Date().toISOString();

    const sql = `
      INSERT INTO users (username, email, passwordHash, createdAt)
      VALUES (?, ?, ?, ?)
    `;

    db.run(sql, [username.trim(), email.trim(), passwordHash, createdAt], function (err) {
      if (err) {
        if (err.message.includes("UNIQUE")) {
          reject({ status: 400, message: "Email already exists." });
        } else {
          reject({ status: 500, message: "Database error." });
        }
        return;
      }

      resolve({
        id: this.lastID,
        username: username.trim(),
        email: email.trim(),
        createdAt
      });
    });
  });
}

function loginUser(email, password) {
  return new Promise((resolve, reject) => {
    const error = validateLoginInput(email, password);

    if (error) {
      reject({ status: 400, message: error });
      return;
    }

    const sql = `SELECT * FROM users WHERE email = ?`;

    db.get(sql, [email.trim()], (err, user) => {
      if (err) {
        reject({ status: 500, message: "Database error." });
        return;
      }

      if (!user) {
        reject({ status: 401, message: "Invalid email or password." });
        return;
      }

      const isPasswordCorrect = bcrypt.compareSync(password, user.passwordHash);

      if (!isPasswordCorrect) {
        reject({ status: 401, message: "Invalid email or password." });
        return;
      }

const secretKey = process.env.JWT_SECRET || "issueflow_secret_key_2026";

const token = jwt.sign(
  { id: user.id, email: user.email, username: user.username },
  secretKey,
  { expiresIn: "2h" }
); 

      resolve({
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    });
  });
}

module.exports = {
  validateRegisterInput,
  validateLoginInput,
  registerUser,
  loginUser
};