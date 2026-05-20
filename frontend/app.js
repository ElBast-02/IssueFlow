const API_URL = "http://localhost:3000/api";
const token = localStorage.getItem("token");
const username = localStorage.getItem("username");

if (!token) {
  window.location.href = "login.html";
}

document.getElementById("welcome").textContent = `Welcome, ${username}`;

const issueForm = document.getElementById("issueForm");
const message = document.getElementById("message");

issueForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const issueId = document.getElementById("issueId").value;
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const priority = document.getElementById("priority").value;
  const status = document.getElementById("status").value;
  const assignedTo = document.getElementById("assignedTo").value.trim();

  if (title.length < 3) {
    message.textContent = "Title must be at least 3 characters.";
    return;
  }

  if (description.length < 5) {
    message.textContent = "Description must be at least 5 characters.";
    return;
  }

  if (!priority) {
    message.textContent = "Please select a priority.";
    return;
  }

  if (!status) {
    message.textContent = "Please select a status.";
    return;
  }

  if (assignedTo.length < 2) {
    message.textContent = "Assigned To must be at least 2 characters.";
    return;
  }

  const issueData = {
    title,
    description,
    priority,
    status,
    assignedTo
  };

  const method = issueId ? "PUT" : "POST";
  const url = issueId
    ? `${API_URL}/issues/${issueId}`
    : `${API_URL}/issues`;

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(issueData)
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message;
      return;
    }

    message.textContent = issueId
      ? "Issue updated successfully."
      : "Issue created successfully.";

    clearForm();
    loadIssues();
  } catch (error) {
    message.textContent = "Could not connect to server.";
  }
});

async function loadIssues() {
  const search = document.getElementById("searchInput").value.trim();
  const status = document.getElementById("statusFilter").value;
  const priority = document.getElementById("priorityFilter").value;

  let url = `${API_URL}/issues?`;

  if (search) {
    url += `search=${encodeURIComponent(search)}&`;
  }

  if (status) {
    url += `status=${encodeURIComponent(status)}&`;
  }

  if (priority) {
    url += `priority=${encodeURIComponent(priority)}&`;
  }

  try {
    const response = await fetch(url, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message;
      return;
    }

    displayIssues(data);
  } catch (error) {
    message.textContent = "Could not load issues.";
  }
}

function displayIssues(issues) {
  const tableBody = document.getElementById("issueTableBody");
  tableBody.innerHTML = "";

  if (issues.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5">No issues found.</td>
      </tr>
    `;
    return;
  }

  issues.forEach((issue) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${issue.title}</td>
      <td>${issue.priority}</td>
      <td>${issue.status}</td>
      <td>${issue.assignedTo}</td>
      <td>
        <button onclick="editIssue(${issue.id}, '${escapeText(issue.title)}', '${escapeText(issue.description)}', '${issue.priority}', '${issue.status}', '${escapeText(issue.assignedTo)}')">Edit</button>
        <button onclick="deleteIssue(${issue.id})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function editIssue(id, title, description, priority, status, assignedTo) {
  document.getElementById("issueId").value = id;
  document.getElementById("title").value = title;
  document.getElementById("description").value = description;
  document.getElementById("priority").value = priority;
  document.getElementById("status").value = status;
  document.getElementById("assignedTo").value = assignedTo;
}

async function deleteIssue(id) {
  if (!confirm("Are you sure you want to delete this issue?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/issues/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message;
      return;
    }

    message.textContent = "Issue deleted successfully.";
    loadIssues();
  } catch (error) {
    message.textContent = "Could not delete issue.";
  }
}

function clearForm() {
  document.getElementById("issueId").value = "";
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("priority").value = "";
  document.getElementById("status").value = "";
  document.getElementById("assignedTo").value = "";
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  window.location.href = "login.html";
}

function escapeText(text) {
  return String(text).replace(/'/g, "\\'");
}

loadIssues();