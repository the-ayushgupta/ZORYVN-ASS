# Finance Data Processing and Access Control Backend

This is a Node.js backend for managing financial records with user roles and access control.

## Important: Environment Setup
⚠️ **Never commit the `.env` file to version control.** Always use `.env.example` as a template. The `.gitignore` file is configured to exclude `.env`.

## Features

- User management with roles (Viewer, Analyst, Admin)
- Financial records CRUD with filtering
- Dashboard summaries (totals, balances, category breakdowns)
- JWT authentication
- Role-based access control

## Setup

1. Install dependencies: `npm install`
2. Create `.env` file from `.env.example`: `cp .env.example .env`
3. Set up MongoDB locally or update `MONGO_URI` in `.env`
4. Update `JWT_SECRET` in `.env` with a strong secret key
5. Run the server: `npm start` or `npm run dev` for development

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user (body: {username, password, roleName})
- `POST /api/auth/login` - Login (body: {username, password}) returns JWT token

### Users (Admin only)
- `GET /api/users` - Get all users
- `PUT /api/users/:id/status` - Update user status (body: {status: 'active'|'inactive'})

### Records
- `POST /api/records` - Create a record (body: {amount, type, category, date?, notes?})
- `GET /api/records` - Get records with optional filters (?type=income&category=food&startDate=...&endDate=...)
- `PUT /api/records/:id` - Update a record
- `DELETE /api/records/:id` - Delete a record

### Dashboard
- `GET /api/dashboard/summary` - Get summary data
- `GET /api/dashboard/recent` - Get recent 10 records

## Roles and Permissions

- **Viewer**: read
- **Analyst**: read, write
- **Admin**: read, write, delete, manage_users

## Assumptions

- MongoDB is used for persistence.
- JWT tokens expire in 1 hour.
- Users can only access their own records.
- Admins can manage all users but not directly access others' records.

## Validation

- Input validation on required fields.
- Proper error messages and status codes.
- Protection against unauthorized actions.