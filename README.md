# 🌿 Health Coach Application System

[![Java Version](https://img.shields.io/badge/Java-17-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot Version](https://img.shields.io/badge/Spring%20Boot-3.x-green.svg)](https://spring.io/projects/spring-boot)
[![React Version](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-purple.svg)](https://vite.dev/)
[![Database](https://img.shields.io/badge/Database-MySQL-blue.svg)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A complete web platform designed to automate the onboarding, evaluation, and notification workflows of professional health coach applications.

---

## 📂 Project Structure

The project is structured into two main components:
- **`backend/`**: Java 17 + Spring Boot REST API service.
- **`frontend/`**: React 18 + Vite SPA client application.

---

## ✨ Key Features

- **Public Registration & Role Boundaries**: Public registration is strictly mapped to the `APPLICANT` role. Staff accounts (`REVIEWER` and `ADMIN`) are managed securely inside the database and protected Admin user controls.
- **JWT Stateless Authentication**: Secure sessionless login workflow using JSON Web Tokens (JWT) signed with HMAC-SHA256. Role-based routing protections exist on both the frontend and backend.
- **Double-Storage Document Uploads**: Supports uploading real files (PDF/JPG/PNG) directly from the PC. Files are uploaded to AWS S3 if credentials are provided, with an automatic fallback to local directory storage (`uploads/applications/...`) when S3 is unavailable.
- **Under Review Auto-Transition**: Applications auto-transition from `PENDING` to `UNDER_REVIEW` as soon as a Reviewer clicks **Inspect** to evaluate them.
- **Persistent Notification Alert System**: Triggers database notifications when applications are submitted, reviewed, or updated, allowing users to keep track of their status.
- **Admin Reports & Dashboard Trends**: Generates date-range reporting and horizontal bar chart trends of application submissions for administrative audit.

---

## 🚀 Getting Started

### 📦 Backend Setup

#### 1. Database Configuration
Ensure MySQL is running locally, then initialize your schema:
```sql
CREATE DATABASE vvi;
```

Update your database credentials and secret key in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/vvi
spring.datasource.username=root
spring.datasource.password=root

# S3 Configurations (Leave empty/dummy to use local fallback directory uploads)
aws.s3.bucket=my-health-coach-bucket
aws.s3.region=us-east-1
aws.access.key.id=
aws.secret.access.key=

# JWT Configurations
jwt.secret=9a76384bf8e782e42c2bfa352d5817c1c045b85a3c61b2b8e3a24c5b1c68e1a1
jwt.expiration=3600000
```

#### 2. Build & Launch Backend
Navigate to the `backend` directory:
```bash
cd backend
mvn clean compile
mvn spring-boot:run
```
The server starts on `http://localhost:8080`.
Open **Swagger UI** for testing API endpoints at `http://localhost:8080/swagger-ui/index.html`.

---

### 💻 Frontend Setup

#### 1. Configure the API Client
Verify that the base API path is configured inside `frontend/src/api.js`:
```javascript
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
});
```

#### 2. Install & Start Frontend
Navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
The frontend client launches on `http://localhost:5173`.

---

## 🔌 API Endpoints Directory

All secured API endpoints require a `Bearer <JWT_Token>` authorization header.

| Endpoint | HTTP Method | Allowed Roles | Description |
| :--- | :---: | :---: | :--- |
| `/auth/register` | `POST` | *Public* | Register an applicant account |
| `/auth/login` | `POST` | *Public* | Authenticate and fetch JWT token |
| `/applications` | `POST` | `APPLICANT` | Submit a new coach application |
| `/applications/my` | `GET` | `APPLICANT` | Fetch applicant's own applications |
| `/applications` | `GET` | `ADMIN`, `REVIEWER` | View all applications in system |
| `/applications/{id}` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | Get details of a single application |
| `/documents/application/{applicationId}` | `POST` | `APPLICANT` | Upload document to application |
| `/documents/application/{applicationId}` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | View files matching application ID |
| `/documents/{id}` | `DELETE` | `APPLICANT` | Delete own uploaded document |
| `/reviews/application/{applicationId}` | `POST` | `ADMIN`, `REVIEWER` | Submit review (Approve/Reject) |
| `/reviews/application/{applicationId}` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | Fetch reviews of an application |
| `/notifications` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | Retrieve logged-in user's notifications |
| `/notifications/{id}/read` | `PUT` | `ADMIN`, `REVIEWER`, `APPLICANT` | Mark notification as read |
| `/users` | `GET` | `ADMIN` | List all users in system |
| `/users/{id}` | `GET` | `ADMIN` | Get user profile details |
| `/users/{id}` | `PUT` | `ADMIN` | Update user profile details |
| `/users/{id}` | `DELETE` | `ADMIN` | Delete user profile |

---

## 📄 License
This project is licensed under the terms of the MIT License.
