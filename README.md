# Task Management REST API

A simple REST API built with Express.js featuring JWT authentication and CRUD operations for task management.

## Features

- **Authentication**: JWT-based authentication with login/logout
- **Task Management**: Complete CRUD operations for tasks
- **User Isolation**: Users can only access their own tasks
- **Token Blacklisting**: Secure logout with token invalidation
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Proper error responses and status codes

## Getting Started

### Installation

```bash
npm install
```

### Environment Setup

The `.env` file is already configured with default values:
- `JWT_SECRET`: Secret key for JWT token signing
- `JWT_EXPIRES_IN`: Token expiration time (default: 7 days)
- `PORT`: Server port (default: 3000)

### Running the Server

```bash
node server.js
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "new_user",
  "password": "securepassword123",
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 3,
    "username": "new_user",
    "email": "user@example.com"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "new_user1",
  "password": "securepassword1231"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer <your_jwt_token>
```

### Tasks (Protected Routes)

All task endpoints require authentication via `Authorization: Bearer <token>` header.

#### Get All Tasks
```http
GET /api/tasks
Authorization: Bearer <your_jwt_token>
```

#### Create Task
```http
POST /api/tasks
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "dueDate": "2024-12-31"
}
```

#### Update Task
```http
PUT /api/tasks/:id
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Updated task title",
  "dueDate": "2024-12-25",
  "completed": true
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <your_jwt_token>
```

## Demo Users

The API comes with pre-loaded demo users:

| Username | Password | Email |
|----------|----------|--------|
| john_doe | password123 | john@example.com |
| jane_smith | password123 | jane@example.com |

## Data Structure

### Task Object
```json
{
  "id": 1,
  "title": "Complete project documentation",
  "dueDate": "2024-12-31",
  "userId": 1,
  "completed": false,
  "createdAt": "2024-12-15T10:30:00.000Z"
}
```

## Security Features

- **Password Hashing**: Uses bcryptjs for secure password storage
- **JWT Authentication**: Stateless authentication with signed tokens
- **Token Blacklisting**: Secure logout with token invalidation
- **Input Validation**: Validates all user inputs
- **User Isolation**: Users can only access their own data

## Error Responses

The API returns consistent error responses:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing or invalid token)
- `403`: Forbidden (expired token)
- `404`: Not Found
- `500`: Internal Server Error

## Testing the API

You can test the API using tools like:
- **curl**
- **Postman**
- **Thunder Client** (VS Code extension)
- **REST Client** (VS Code extension)

### Example curl commands:

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_doe","password":"password123"}'

# Get tasks (replace TOKEN with actual JWT)
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer TOKEN"

# Create task
curl -X POST http://localhost:3000/api/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task","dueDate":"2024-12-31"}'
```

## Development Notes

- Uses in-memory storage for simplicity (data resets on server restart)
- For production, replace with a proper database (MongoDB, PostgreSQL, etc.)
- Consider implementing rate limiting for production use
- Add request logging for better debugging
- Implement proper data validation schemas (e.g., using Joi or Yup)