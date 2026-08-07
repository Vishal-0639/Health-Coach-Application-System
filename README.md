# 🌿 Health Coach Application System - Backend Service

[![Java Version](https://img.shields.io/badge/Java-17-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot Version](https://img.shields.io/badge/Spring%20Boot-3.x-green.svg)](https://spring.io/projects/spring-boot)
[![Security](https://img.shields.io/badge/Security-Spring%20Security%20%26%20JWT-blue.svg)](https://spring.io/projects/spring-security)
[![Database](https://img.shields.io/badge/Database-MySQL-blue.svg)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A state-of-the-art backend service designed for managing the onboarding, review, and notification workflows of professional health coach applications. Built with **Java 17**, **Spring Boot**, **Spring Security (JWT)**, and **MySQL**, following strict REST API best practices and clean architecture patterns.

---

## 📋 Table of Contents
- [Project Workflow](#-project-workflow)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [API Directory](#-api-directory)
- [Database Configuration](#-database-configuration)
- [Getting Started](#-getting-started)
- [Testing via Swagger UI](#-testing-via-swagger-ui)

---

## 🔄 Project Workflow

```
[ Applicant ]                              [ Reviewer ]
     │                                           │
     ├── 1. Register Account                     │
     ├── 2. Login & Receive JWT                  │
     ├── 3. Submit Coach Application             │
     ├── 4. Upload Documents                     │
     │                                           │
     │   (Notification Dispatched)               │
     │                                           │
     │                                           ├── 5. Login & Receive JWT
     │                                           ├── 6. Fetch Pending Applications
     │                                           └── 7. Submit Application Review
     │                                                     (APPROVED / REJECTED)
     │   (Notification Dispatched)
     │
     ├── 8. Fetch Status & Notifications
     └── 9. Mark Notifications as Read
```

---

## ✨ Key Features

* **JWT Stateless Authentication**: Secure sessionless login workflow using JSON Web Tokens (JWT) signed with HMAC-SHA256.
* **Role-Based Access Control (RBAC)**: Fine-grained access control enabled globally via method-level `@PreAuthorize` annotations for three user roles:
  - **`APPLICANT`**: Submit applications, upload documents, check statuses, and manage personal notifications.
  - **`REVIEWER`**: Inspect uploaded documentation, make review decisions, and list applications.
  - **`ADMIN`**: Full user profile administration and system-wide configurations.
* **Contextual Ownership Boundaries**: Context-aware services that resolve resource scopes dynamically from the authentication context (`SecurityContextHolder`), preventing data exposure across users.
* **Clean Architecture Separation**: Pure data-transfer models (DTOs) mapped manually through component mappers to avoid exposing bidirectional JPA entity graphs and database secrets (like hashed passwords) to Swagger.
* **Unified Review Automation**: Consolidates review log creation, status transitions, and notification dispatches into a single atomic database transaction.

---

## 🏗️ System Architecture

The application adheres to the industry-standard clean layered architecture:

```
                  ┌───────────────────────────────┐
                  │          Swagger UI           │
                  └───────────────┬───────────────┘
                                  │ JSON (DTOs)
                  ┌───────────────▼───────────────┐
                  │       Controller Layer        │ ◄─── JWT Filter / RBAC Interceptor
                  └───────────────┬───────────────┘
                                  │ DTOs / Entities
                  ┌───────────────▼───────────────┐
                  │         Service Layer         │ ◄─── Business Logic & Context Checks
                  └───────────────┬───────────────┘
                                  │ JPA Entities
                  ┌───────────────▼───────────────┐
                  │       Repository Layer        │ ◄─── Spring Data JPA Interfaces
                  └───────────────┬───────────────┘
                                  │ SQL Queries
                  ┌───────────────▼───────────────┐
                  │         MySQL Database        │
                  └───────────────────────────────┘
```

---

## 🔌 API Directory

All secured API endpoints require a `Bearer <JWT_Token>` authorization header.

| Endpoint | HTTP Method | Request Body | Response Body | Allowed Roles | Description |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `/auth/register` | `POST` | `UserRequest` | `{ "message": "..." }` | *Public* | Register a new user profile |
| `/auth/login` | `POST` | `LoginRequest` | `LoginResponse` | *Public* | Authenticate and fetch JWT token |
| `/applications` | `POST` | `ApplicationRequest` | `ApplicationResponse` | `APPLICANT` | Submit a new coach application |
| `/applications/my` | `GET` | *None* | `List<Application>` | `APPLICANT` | Fetch applicant's own applications |
| `/applications` | `GET` | *None* | `List<Application>` | `ADMIN`, `REVIEWER` | View all applications in system |
| `/applications/{id}` | `GET` | *None* | `Application` | `ADMIN`, `REVIEWER`, `APPLICANT` | Get details of a single application |
| `/documents/application/{applicationId}` | `POST` | `ApplicationDocumentRequest` | `ApplicationDocumentResponse` | `APPLICANT` | Upload document to application |
| `/documents/application/{applicationId}` | `GET` | *None* | `List<ApplicationDocumentResponse>` | `ADMIN`, `REVIEWER`, `APPLICANT` | View files matching application ID |
| `/documents/{id}` | `DELETE` | *None* | *None* | `APPLICANT` | Delete own uploaded document |
| `/reviews/application/{applicationId}` | `POST` | `ApplicationReviewRequest` | `ApplicationReviewResponse` | `ADMIN`, `REVIEWER` | Submit review (Approve/Reject) |
| `/reviews/application/{applicationId}` | `GET` | *None* | `List<ApplicationReviewResponse>` | `ADMIN`, `REVIEWER`, `APPLICANT` | Fetch reviews of an application |
| `/notifications` | `GET` | *None* | `List<NotificationResponse>` | `ADMIN`, `REVIEWER`, `APPLICANT` | Retrieve logged-in user's notifications |
| `/notifications/{id}/read` | `PUT` | *None* | `NotificationResponse` | `ADMIN`, `REVIEWER`, `APPLICANT` | Mark notification as read |
| `/users` | `GET` | *None* | `List<UserResponse>` | `ADMIN` | List all users in system |
| `/users/{id}` | `GET` | *None* | `UserResponse` | `ADMIN` | Get user profile details |
| `/users/{id}` | `PUT` | `UserRequest` | `UserResponse` | `ADMIN` | Update user profile details |
| `/users/{id}` | `DELETE` | *None* | *None* | `ADMIN` | Delete user profile |

---

## 🗄️ Database Configuration

Database credentials are managed externally in the standard Spring properties profile.

### File: `src/main/resources/application.properties`
```properties
# MySQL Connection Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/vvi
spring.datasource.username=root
spring.datasource.password=root

# JPA / Hibernate Properties
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# JWT Configurations
jwt.secret=9a76384bf8e782e42c2bfa352d5817c1c045b85a3c61b2b8e3a24c5b1c68e1a1
jwt.expiration=3600000
```

---

## 🏁 Getting Started

### 1. Database Setup
Ensure you have MySQL installed and running locally, then initialize the database:
```sql
CREATE DATABASE vvi;
```

### 2. Build & Launch
Clone the project and build it with Maven:
```bash
# Clone the repository
git clone https://github.com/Vishal-0639/Health-Coach-Application-System.git
cd Health-Coach-Application-System

# Compile and package the project
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run
```

---

## 🧪 Testing via Swagger UI

Swagger UI is configured with an OpenAPI Bearer security scheme for easy manual endpoint testing:

1. Open your browser and navigate to:
   ```
   http://localhost:8080/swagger-ui/index.html
   ```
2. **Authenticate**: Call the `/auth/login` endpoint with your credentials. Copy the JWT `token` from the JSON response.
3. **Authorize**:
   - Click the green **Authorize** button at the top of the Swagger page.
   - Enter `Bearer <your_copied_token>` inside the input box and click **Authorize**.
4. Test secured endpoints directly from the interface based on your role privileges!
