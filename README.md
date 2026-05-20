# Issue Flow

Issue Flow is a simple JWT-based issue management system. It allows users to register, login, and manage their own issues. Each user can only view, create, update, and delete their own records.

## Project Description

This project was developed for the System Analysis and Design course. It is a full-stack CRUD web application built using a Vanilla JavaScript frontend, Node.js/Express backend, SQLite database, REST API, JWT authentication, Swagger API documentation, and unit testing.

## Main Features

- User registration
- User login
- JWT authentication
- User-specific data isolation
- Create issues
- View issues
- Update issues
- Delete issues
- Search issues by title
- Filter issues by status
- Filter issues by priority
- Frontend validation
- Backend validation
- Swagger API documentation
- Unit testing for business logic

## Technologies Used

- HTML
- CSS
- Vanilla JavaScript
- Node.js
- Express.js
- SQLite
- JWT
- bcrypt
- Swagger
- Jest
- Git and GitHub

## Project Structure

```text
IssueFlow/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── issueController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── issueRoutes.js
│   ├── services/
│   │   ├── authService.js
│   │   └── issueService.js
│   ├── tests/
│   │   ├── authService.test.js
│   │   └── issueService.test.js
│   ├── db.js
│   ├── server.js
│   └── swagger.js
├── frontend/
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── style.css
│   ├── auth.js
│   └── app.js
├── package.json
├── README.md
└── .gitignore