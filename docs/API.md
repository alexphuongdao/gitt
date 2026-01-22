# API Documentation

## Authentication
All endpoints require Bearer token authentication.

## Endpoints

### GET /api/users
Returns a list of all users.

**Response:**
```json
[
  { "id": 1, "name": "Alice", "role": "admin" },
  { "id": 2, "name": "Bob", "role": "user" }
]
```

### POST /api/users
Creates a new user.

**Request:**
```json
{
  "name": "Charlie",
  "role": "user"
}
```

**Response:** 201 Created
```json
{ "id": 3, "name": "Charlie", "role": "user" }
```

## Error Handling
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error
