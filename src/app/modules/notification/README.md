# Notification Module

This module handles notification operations for the Serve-wave Backend.

## API Endpoints

### Create Notification

**POST** `/api/notification`

Creates a new notification for a user.

#### Request Body

```json
{
  "userId": "string (required)",
  "message": "string (required)",
  "read": "boolean (optional, defaults to false)"
}
```

#### Example Request

```bash
curl -X POST http://localhost:5000/api/notification \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "message": "Your order has been processed successfully!",
    "read": false
  }'
```

#### Response

```json
{
  "success": true,
  "message": "Notification created successfully",
  "data": {
    "id": "notification-uuid",
    "userId": "user-uuid",
    "message": "Your order has been processed successfully!",
    "read": false,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z",
    "auth": {
      "id": "user-uuid",
      "email": "user@example.com",
      "role": "USER"
    }
  }
}
```

#### Validation

- `userId`: Must be a valid UUID of an existing user
- `message`: Must be a non-empty string
- `read`: Optional boolean, defaults to false

#### Error Responses

- **400 Bad Request**: Invalid request body or validation errors
- **404 Not Found**: User not found
- **500 Internal Server Error**: Server error

## Database Schema

The notification is stored in the `Notification` table with the following structure:

```sql
model Notification {
  id        String   @id @default(uuid())
  userId    String
  read      Boolean  @default(false)
  message   String
  createdAt DateTime @default(now())
  auth      Auth     @relation(fields: [userId], references: [id])
}
```

## Implementation Details

- **Controller**: `notification.controller.ts`
- **Service**: `notification.service.ts`
- **Routes**: `notification.route.ts`
- **Validation**: `notification.validation.ts`
- **Interfaces**: `notification.interface.ts`

The API follows the existing project structure and patterns, including:
- Zod validation schemas
- Proper error handling
- TypeScript interfaces
- Prisma ORM integration
- RESTful API design
