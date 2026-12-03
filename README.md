# SWEETY – Glucose Reading Tracker

A full-stack web application for recording, managing, and monitoring daily blood glucose readings. SWEETY helps users track their glucose levels, view daily and monthly reports, and understand their reading history through a simple dashboard.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- User-specific data access.

### Glucose Reading Management
- Add, view, edit, and delete glucose readings.
- Record readings by date and time slot.
- Glucose values are recorded in mg/dL.
- Supports four daily time slots:
  - Morning fasting
  - After breakfast
  - After lunch
  - After dinner

### Validation
- Glucose values must be between 40 and 600 mg/dL.
- Only one reading is allowed per time slot per day.
- Maximum of four readings per day.
- Future dates are not allowed.
- Database constraints help maintain data integrity.

### Reports and Dashboard
- Daily glucose report.
- Current month-to-date report.
- Previous full-month report.
- Highest and lowest glucose readings.
- Average glucose level.
- Total number of readings.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP Client | Axios |
| Forms & Validation | Formik, Yup |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcrypt |
| Deployment | Docker, Docker Compose |

## Project Structure

```text
kenpath_project/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── .env
│   ├── Dockerfile
│   └── index.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── ...
│   ├── Dockerfile
│   └── package.json
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

Docker Desktop must be running before starting the application.

### 1. Clone the Repository

```bash
git clone https://github.com/abhnavv/sweety-glucose-tracker
```

Navigate into the project:

```bash
cd kenpath_project
```

### 2. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Example:

```env
DB_NAME=sweety_db
DB_USER=postgres
DB_PASSWORD=your_secure_password
JWT_SECRET=your_secure_jwt_secret
```

Use your own secure credentials. Never upload your actual `.env` file to GitHub.

### 3. Start the Application Using Docker

Run:

```bash
docker compose up --build -d
```

Docker Compose automatically starts:

- PostgreSQL database
- Express backend
- React frontend

The database schema and sample data are initialized when the PostgreSQL data volume is first created.

### 4. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5001 |
| PostgreSQL | localhost:5433 |

### 5. Check Container Status

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs
```

View backend logs:

```bash
docker compose logs backend
```

### 6. Stop the Application

```bash
docker compose down
```

This stops the containers while preserving database data.

To remove the database volume and its stored data as well:

```bash
docker compose down -v
```

**Warning:** This permanently deletes the PostgreSQL data stored in the Docker volume.

## Demo Account

The database seed script creates a sample account for testing.

| Field | Value |
|---|---|
| Email | demo@sweety.test |
| Password | Demo@123 |

You can also register a new account.

## API Endpoints

The following endpoints are implemented in the backend. Use the API base URL `http://localhost:5001` and include the appropriate authentication token for protected routes.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Login user |

### Glucose Readings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/add` | Add a glucose reading |
| GET | `/readings` | Get user readings |
| PUT | `/edit/:id` | Update a reading |
| DELETE | `/delete/:id` | Delete a reading |

### Reports

| Method | Endpoint | Description |
|---|---|---|
| GET | `/reports/daily` | Get daily report |
| GET | `/reports/current-month` | Get current month report |
| GET | `/reports/previous-month` | Get previous month report |

*Note: Add your configured API route prefix to these paths if your Express application mounts the router under a prefix.*

## Database Design

### Users Table

Stores user account information.

- `id`
- `name`
- `email`
- `hashed_password`
- `created_at`

### Readings Table

Stores glucose readings associated with individual users.

- `id`
- `user_id`
- `reading_date`
- `time_slot`
- `glucose_value`
- `created_at`

A foreign key connects each reading to its corresponding user.

## Security

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Protected routes require authentication.
- Users can access only their own readings.
- Environment variables are used for sensitive configuration.
- PostgreSQL constraints help prevent invalid and duplicate readings.

## Application Workflow

1. User registers or logs in.
2. JWT authentication protects private routes.
3. User records daily glucose readings.
4. User can view, update, and delete readings.
5. Dashboard displays glucose statistics.
6. Reports provide daily and monthly summaries.

## Testing

The following functionality has been tested:

- User registration and login.
- Authentication and protected routes.
- Adding glucose readings.
- Updating and deleting readings.
- Reading validation.
- Daily and monthly reports.
- PostgreSQL database integration.
- Docker-based application deployment.

## Future Enhancements

- Glucose trend analysis and visualization.
- Personalized glucose insights.
- AI-powered health recommendations.
- Exportable glucose reports.
- Reminder notifications.

## Project Demo Video

Watch the SWEETY application demonstration:

[▶ Watch SWEETY Project Demo](https://drive.google.com/drive/u/1/folders/1xvz9QCRP7KJTPTLyB09dO2IVXoBC5WlY)

The demonstration covers user authentication, glucose reading management, dashboard statistics, reports, and Docker deployment.
## Author

**Abhinav P K**

Full Stack Developer | Computer Science Engineering Student

---

**SWEETY – Track Your Glucose. Understand Your Health.**