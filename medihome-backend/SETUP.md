# MediHome Backend Setup

This is the backend API for the MediHome healthcare platform.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup
1. Install MySQL if not already installed
2. Create a MySQL database:
   ```sql
   CREATE DATABASE medihome_db;
   ```
3. Run the database schema:
   ```bash
   mysql -u root -p medihome_db < database.sql
   ```

### 3. Environment Configuration
1. Copy the example environment file:
   ```bash
   cp env.example .env
   ```
2. Update `.env` with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_actual_password
   DB_NAME=medihome_db
   JWT_SECRET=your_secure_jwt_secret
   PORT=5000
   ```

### 4. Start the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)
- `GET /api/users` - Get all users (admin only)

### Bookings
- `POST /api/bookings` - Create a booking (protected)
- `GET /api/bookings/user` - Get user's bookings (protected)
- `GET /api/bookings` - Get all bookings (admin/provider)
- `PUT /api/bookings/:id` - Update booking (protected)
- `DELETE /api/bookings/:id` - Delete booking (protected)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get specific service
- `POST /api/services` - Create service (admin only)
- `PUT /api/services/:id` - Update service (admin only)
- `DELETE /api/services/:id` - Delete service (admin only)

### Feedback
- `POST /api/feedback` - Submit feedback (protected)
- `GET /api/feedback` - Get user's feedback (protected)
- `GET /api/feedback/all` - Get all feedback (admin/provider)

### Notifications
- `GET /api/notifications` - Get user's notifications (protected)
- `PUT /api/notifications/:id/read` - Mark notification as read (protected)
- `DELETE /api/notifications/:id` - Delete notification (protected)

## Sample Data

The database includes:
- Sample services (consultations, therapy, dental, etc.)
- Admin user (email: admin@medihome.com, password: admin123)

## Testing the API

You can test the API using tools like Postman or curl:

```bash
# Register a new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","role":"patient"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
``` 