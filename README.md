# Health Coach Application System

[![Java Version](https://img.shields.io/badge/Java-17-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.x-green.svg)](https://spring.io/projects/spring-boot)
[![React Version](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-purple.svg)](https://vite.dev/)
[![Database](https://img.shields.io/badge/Database-MySQL-blue.svg)](https://www.mysql.com/)
[![Security](https://img.shields.io/badge/Auth-JWT%20(HMAC--SHA256)-red.svg)](https://jwt.io/)
[![UI Style](https://img.shields.io/badge/Theme-Glassmorphism-cyan.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern full-stack web platform designed to streamline and automate the onboarding, credential verification, multi-tier review, and status tracking for professional health coach applications. Built with a robust Spring Boot backend, a responsive React 19 single-page client, and a sleek frosted-glass UI.

---

## 📌 Table of Contents

- [Architectural Overview](#-architectural-overview)
- [Key Features & Capabilities](#-key-features--capabilities)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Endpoints Directory](#-api-endpoints-directory)
- [Role-Based Access Control](#-role-based-access-control)
- [License](#-license)

---

## 🏗 Architectural Overview

The application follows a decoupled client-server architecture:
- **Backend**: Spring Boot REST API service utilizing Spring Security and JWT tokens for stateless authentication, JPA/Hibernate for database persistence, and a dedicated local storage service for secure document handling.
- **Frontend**: React 19 Single Page Application (SPA) bundled with Vite 8, featuring dynamic deep-link tab routing, interactive SVG analytics, and a custom CSS glassmorphism theme.

---

## ✨ Key Features & Capabilities

### 🌐 Modern Glassmorphic Landing Page
- Professional hero showcase with branding and clear value propositions.
- Quick-access navigation to Login and Registration portals directly from the header.
- Immersive frosted-glass aesthetic with smooth hover effects and responsive layouts.

### 👥 Role-Based Access Control (RBAC)
- **`APPLICANT`**: Register, fill multi-step applications, upload supporting credentials/certifications, preview documents, and track review status.
- **`REVIEWER`**: Inspect pending applications, preview candidate documentation directly in-browser, and submit formal approval or rejection feedback.
- **`ADMIN`**: Complete administrative oversight—manage users and roles, audit all submissions, view executive metric KPIs, and generate period reports.

### 🔗 Dynamic Deep-Link Sub-Routing
- Dashboard sub-views operate with dedicated URL endpoints (`/applicant/:tab`, `/reviewer/:tab`, `/admin/:tab`).
- Enables direct bookmarking, link sharing, and full browser history navigation (back/forward) without losing dashboard state.

### 👁️ Enhanced Form Security & Password Visibility Toggle
- Unified `PasswordInput` component with corner-aligned SVG eye toggle across all forms (Login, Register, Admin User Creation, and Profile updates).
- Seamless switching between masked and visible states for improved usability.

### 📁 Dedicated Local Document Storage & Preview Engine
- **Zero Cloud Dependencies**: Complete replacement of external S3 cloud storage with a fast, self-contained local filesystem engine (`uploads/applications/`).
- **In-Browser Document Streaming**: Custom `/documents/view/{id}` endpoint delivering media with accurate MIME-type headers (PDF, PNG, JPEG) for instant in-app previews.

### ⚡ Automatic Application Lifecycle Management
- Immediate status transition from `PENDING` to `UNDER_REVIEW` as soon as a reviewer begins evaluating an application.
- Prevents redundant reviewer collision and guarantees workflow transparency.

### 📊 Advanced Period Analytics & Metric Dashboard
- **Quick-Select Presets**: Filter analytics by *Today*, *Last 7 Days*, *Last 30 Days*, *This Month*, or *All Time*, alongside custom date-range pickers.
- **KPI Summary Grid**: Instant metrics for Total Applications, Approved, Rejected, and Pending counts, accompanied by automated approval rate percentages.
- **Segmented Progress Distribution**: Visual horizontal status bar highlighting relative application volume by outcome.
- **Interactive Trends Chart**: SVG-driven monthly application trend visualization styled to match the dark glassmorphic palette.

### 🔔 Real-Time In-App Notifications
- Notification events dispatched on key triggers (application submission, review decisions, profile changes).
- Mark-as-read workflows and dedicated notification centers for every role.

---

## 🛠 Technology Stack

### Backend
- **Framework**: Spring Boot 3.5.x
- **Language**: Java 17
- **Security**: Spring Security + JWT (JSON Web Tokens via HMAC-SHA256)
- **Data Persistence**: Spring Data JPA & Hibernate
- **Database**: MySQL 8.x
- **Documentation**: Swagger / OpenAPI 3.0
- **Build Tool**: Apache Maven

### Frontend
- **Library**: React 19
- **Bundler / Dev Server**: Vite 8.x
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Iconography**: Lucide React
- **Styling**: Vanilla CSS3 (Custom Glassmorphism, CSS Grid, Flexbox)

---

## 📂 Project Structure

```
healthcoachapplicationsystem/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/healthcoachapplicationsystem/
│   │   │   │   ├── config/          # Security, JWT filters & Web MVC configurations
│   │   │   │   ├── controller/      # REST API Controllers (Auth, Apps, Docs, Reviews, Users, etc.)
│   │   │   │   ├── dto/             # Request & Response Data Transfer Objects
│   │   │   │   ├── model/           # JPA Entities (User, Application, Document, Review, Notification)
│   │   │   │   ├── repository/      # Spring Data JPA Repositories
│   │   │   │   └── service/         # Business Logic & Local File Storage Service
│   │   │   └── resources/
│   │   │       └── application.properties # Server & Database Configuration
│   └── pom.xml                      # Maven Dependencies & Plugins
│
├── frontend/
│   ├── src/
│   │   ├── components/              # Shared UI components (PasswordInput, Navbar, Modals)
│   │   ├── context/                 # AuthContext & Session State Management
│   │   ├── pages/
│   │   │   ├── admin/               # Admin Dashboard, Overview, Users, Reports
│   │   │   ├── applicant/           # Applicant Dashboard, Application Forms, Documents
│   │   │   ├── auth/                # Login & Registration Pages
│   │   │   ├── landing/             # Modern Glassmorphic Landing Page
│   │   │   └── reviewer/            # Reviewer Dashboard & Evaluation Workflows
│   │   ├── App.jsx                  # Route definitions & protected route guards
│   │   ├── api.js                   # Axios interceptor & baseURL configuration
│   │   └── main.jsx                 # Entry point
│   ├── package.json                 # Node scripts & dependencies
│   └── vite.config.js               # Vite configuration
│
└── README.md                        # Documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Java Development Kit (JDK)**: Version 17 or higher
- **Node.js**: Version 18.x or higher (npm v9+)
- **MySQL**: Version 8.x
- **Apache Maven**: Version 3.8+ (or use Maven wrapper)

---

### Backend Setup

#### 1. Configure the Database
Ensure your MySQL server is running and create a new schema:
```sql
CREATE DATABASE healthcoach_db;
```

#### 2. Configure Application Properties
Update `backend/src/main/resources/application.properties` with your local database credentials:
```properties
spring.application.name=healthcoachapplicationsystem

spring.datasource.url=jdbc:mysql://localhost:3306/healthcoach_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# JWT Configurations
jwt.secret=YOUR_SECURE_256_BIT_SECRET_KEY_BASE64_OR_HEX
jwt.expiration=3600000
```

#### 3. Build and Run the Backend
Navigate to the `backend` folder:
```bash
cd backend
mvn clean compile
mvn spring-boot:run
```
The REST API will launch at `http://localhost:8080`.  
Access interactive API documentation at `http://localhost:8080/swagger-ui/index.html`.

---

### Frontend Setup

#### 1. Install Dependencies
Navigate to the `frontend` folder:
```bash
cd frontend
npm install
```

#### 2. Verify API Base URL
Ensure `frontend/src/api.js` points to your backend instance:
```javascript
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
});

export default api;
```

#### 3. Start Development Server
```bash
npm run dev
```
The client will start at `http://localhost:5173`. Open your browser to explore the landing page.

---

## 🔌 API Endpoints Directory

All secured endpoints require an `Authorization: Bearer <JWT_TOKEN>` header.

| Endpoint | Method | Access | Description |
| :--- | :---: | :---: | :--- |
| `/auth/register` | `POST` | Public | Register a new applicant account |
| `/auth/login` | `POST` | Public | Authenticate user and receive JWT token |
| `/applications` | `POST` | `APPLICANT` | Submit a new health coach application |
| `/applications/my` | `GET` | `APPLICANT` | Fetch submitted applications of logged-in coach |
| `/applications` | `GET` | `ADMIN`, `REVIEWER` | Retrieve all applications across the system |
| `/applications/{id}` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | Fetch detailed record of a single application |
| `/documents/application/{applicationId}` | `POST` | `APPLICANT` | Upload supporting document file to local storage |
| `/documents/application/{applicationId}` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | Retrieve metadata of documents for an application |
| `/documents/view/{id}` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | Stream/preview document content directly in browser |
| `/documents/{id}` | `DELETE` | `APPLICANT` | Remove an uploaded document |
| `/reviews/application/{applicationId}` | `POST` | `ADMIN`, `REVIEWER` | Submit review decision (Approve / Reject) |
| `/reviews/application/{applicationId}` | `GET` | `ADMIN`, `REVIEWER`, `APPLICANT` | Retrieve audit reviews for an application |
| `/notifications` | `GET` | Authenticated | Fetch notifications for logged-in user |
| `/notifications/{id}/read` | `PUT` | Authenticated | Mark a specific notification as read |
| `/users` | `GET` | `ADMIN` | List all users in the system |
| `/users/{id}` | `GET` | `ADMIN` | Fetch user profile details |
| `/users/{id}` | `PUT` | `ADMIN` | Update user role and profile details |
| `/users/{id}` | `DELETE` | `ADMIN` | Remove user from the system |

---

## 🛡️ Role-Based Access Control

| Feature / Action | Applicant | Reviewer | Admin |
| :--- | :---: | :---: | :---: |
| Browse Landing Page & Auth | ✅ | ✅ | ✅ |
| Submit New Coach Application | ✅ | ❌ | ❌ |
| Upload & Manage Documents | ✅ | ❌ | ❌ |
| View / Stream Document Previews | ✅ | ✅ | ✅ |
| Review Applications (Approve / Reject) | ❌ | ✅ | ✅ |
| Inspect Applications (Auto `UNDER_REVIEW`) | ❌ | ✅ | ✅ |
| Filter Applications by Period / Custom Range | ❌ | ❌ | ✅ |
| View System Analytics & Reports | ❌ | ❌ | ✅ |
| Manage User Accounts & System Roles | ❌ | ❌ | ✅ |

---

## 📄 License

This project is licensed under the terms of the [MIT License](LICENSE).
