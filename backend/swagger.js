const swaggerUi = require("swagger-ui-express");

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Issue Flow API",
    version: "1.0.0",
    description: "API documentation for Issue Flow, a JWT-based issue management system."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local server"
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  },
  paths: {
    "/api/auth/register": {
      post: {
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                username: "user1",
                email: "user1@test.com",
                password: "123456"
              }
            }
          }
        },
        responses: {
          201: {
            description: "User registered successfully"
          },
          400: {
            description: "Validation error or email already exists"
          }
        }
      }
    },
    "/api/auth/login": {
      post: {
        summary: "Login user and return JWT token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                email: "user1@test.com",
                password: "123456"
              }
            }
          }
        },
        responses: {
          200: {
            description: "Login successful"
          },
          401: {
            description: "Invalid email or password"
          }
        }
      }
    },
    "/api/issues": {
      get: {
        summary: "Get issues for the logged-in user",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "search",
            in: "query",
            required: false,
            schema: { type: "string" }
          },
          {
            name: "status",
            in: "query",
            required: false,
            schema: { type: "string" }
          },
          {
            name: "priority",
            in: "query",
            required: false,
            schema: { type: "string" }
          }
        ],
        responses: {
          200: {
            description: "List of user-specific issues"
          },
          401: {
            description: "Token missing"
          },
          403: {
            description: "Invalid token"
          }
        }
      },
      post: {
        summary: "Create a new issue for the logged-in user",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                title: "Login bug",
                description: "Login button does not respond",
                priority: "High",
                status: "Open",
                assignedTo: "Mohamad"
              }
            }
          }
        },
        responses: {
          201: {
            description: "Issue created successfully"
          },
          400: {
            description: "Validation error"
          }
        }
      }
    },
    "/api/issues/{id}": {
      get: {
        summary: "Get one issue owned by the logged-in user",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        responses: {
          200: {
            description: "Issue found"
          },
          404: {
            description: "Issue not found"
          }
        }
      },
      put: {
        summary: "Update one issue owned by the logged-in user",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                title: "Updated login bug",
                description: "Login button problem was checked",
                priority: "Medium",
                status: "In Progress",
                assignedTo: "Mohamad"
              }
            }
          }
        },
        responses: {
          200: {
            description: "Issue updated successfully"
          },
          404: {
            description: "Issue not found or not owned by user"
          }
        }
      },
      delete: {
        summary: "Delete one issue owned by the logged-in user",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        responses: {
          200: {
            description: "Issue deleted successfully"
          },
          404: {
            description: "Issue not found or not owned by user"
          }
        }
      }
    }
  }
};

function setupSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

module.exports = setupSwagger;