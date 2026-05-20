const db = require("../db");

const allowedPriorities = ["Low", "Medium", "High"];
const allowedStatuses = ["Open", "In Progress", "Closed"];

function validateIssueInput(title, description, priority, status, assignedTo) {
  if (!title || title.trim().length < 3) {
    return "Title must be at least 3 characters.";
  }

  if (!description || description.trim().length < 5) {
    return "Description must be at least 5 characters.";
  }

  if (!allowedPriorities.includes(priority)) {
    return "Priority must be Low, Medium, or High.";
  }

  if (!allowedStatuses.includes(status)) {
    return "Status must be Open, In Progress, or Closed.";
  }

  if (!assignedTo || assignedTo.trim().length < 2) {
    return "Assigned To must be at least 2 characters.";
  }

  return null;
}

function getIssues(userId, filters = {}) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM issues WHERE userId = ?`;
    const params = [userId];

    if (filters.search) {
      sql += ` AND title LIKE ?`;
      params.push(`%${filters.search}%`);
    }

    if (filters.status) {
      sql += ` AND status = ?`;
      params.push(filters.status);
    }

    if (filters.priority) {
      sql += ` AND priority = ?`;
      params.push(filters.priority);
    }

    sql += ` ORDER BY id DESC`;

    db.all(sql, params, (err, rows) => {
      if (err) {
        reject({ status: 500, message: "Database error." });
        return;
      }

      resolve(rows);
    });
  });
}

function getIssueById(id, userId) {
  return new Promise((resolve, reject) => {
    const sql = `SELECT * FROM issues WHERE id = ? AND userId = ?`;

    db.get(sql, [id, userId], (err, row) => {
      if (err) {
        reject({ status: 500, message: "Database error." });
        return;
      }

      if (!row) {
        reject({ status: 404, message: "Issue not found." });
        return;
      }

      resolve(row);
    });
  });
}

function createIssue(data, userId) {
  return new Promise((resolve, reject) => {
    const { title, description, priority, status, assignedTo } = data;

    const error = validateIssueInput(title, description, priority, status, assignedTo);

    if (error) {
      reject({ status: 400, message: error });
      return;
    }

    const createdAt = new Date().toISOString();

    const sql = `
      INSERT INTO issues (title, description, priority, status, assignedTo, createdAt, userId)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        title.trim(),
        description.trim(),
        priority,
        status,
        assignedTo.trim(),
        createdAt,
        userId
      ],
      function (err) {
        if (err) {
          reject({ status: 500, message: "Database error." });
          return;
        }

        resolve({
          id: this.lastID,
          title: title.trim(),
          description: description.trim(),
          priority,
          status,
          assignedTo: assignedTo.trim(),
          createdAt,
          userId
        });
      }
    );
  });
}

function updateIssue(id, data, userId) {
  return new Promise((resolve, reject) => {
    const { title, description, priority, status, assignedTo } = data;

    const error = validateIssueInput(title, description, priority, status, assignedTo);

    if (error) {
      reject({ status: 400, message: error });
      return;
    }

    const sql = `
      UPDATE issues
      SET title = ?, description = ?, priority = ?, status = ?, assignedTo = ?
      WHERE id = ? AND userId = ?
    `;

    db.run(
      sql,
      [
        title.trim(),
        description.trim(),
        priority,
        status,
        assignedTo.trim(),
        id,
        userId
      ],
      function (err) {
        if (err) {
          reject({ status: 500, message: "Database error." });
          return;
        }

        if (this.changes === 0) {
          reject({ status: 404, message: "Issue not found or not owned by this user." });
          return;
        }

        resolve({
          id: Number(id),
          title: title.trim(),
          description: description.trim(),
          priority,
          status,
          assignedTo: assignedTo.trim(),
          userId
        });
      }
    );
  });
}

function deleteIssue(id, userId) {
  return new Promise((resolve, reject) => {
    const sql = `DELETE FROM issues WHERE id = ? AND userId = ?`;

    db.run(sql, [id, userId], function (err) {
      if (err) {
        reject({ status: 500, message: "Database error." });
        return;
      }

      if (this.changes === 0) {
        reject({ status: 404, message: "Issue not found or not owned by this user." });
        return;
      }

      resolve({ message: "Issue deleted successfully." });
    });
  });
}

module.exports = {
  validateIssueInput,
  getIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue
};