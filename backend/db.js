const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./backend/database.sqlite", (err) => {
  if (err) {
    console.error("Database connection error:", err.message);
  } else if (process.env.NODE_ENV !== "test") {
    console.log("Connected to SQLite database.");
  }
});
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      passwordHash TEXT NOT NULL,
      createdAt TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS issues (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      priority TEXT NOT NULL,
      status TEXT NOT NULL,
      assignedTo TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      userId INTEGER NOT NULL,
      FOREIGN KEY (userId) REFERENCES users(id)
    )
  `);
});

module.exports = db;