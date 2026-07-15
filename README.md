# Health Coach Application System - Backend

A robust, enterprise-grade Spring Boot backend application built for managing health coach registrations, applications, document verification, review decisions, and notifications.

---

## 🚀 Features

- **JWT Authentication & Authorization**: Stateless security configuration using custom filters, token providers, and role-based access control (RBAC).
- **User Roles**: Supports `APPLICANT`, `REVIEWER`, and `ADMIN` roles.
- **Application Submission**: Applicants can submit application details, check progress, and upload supporting documents.
- **Unified Review System**: Reviewers can review applications (Approve/Reject) in a single workflow.
- **Automated Notifications**: Sends contextual status updates to applicants when applications are submitted, approved, or rejected.
- **Swagger UI Integration**: Exposes complete API specifications and contains a built-in JWT **Authorize** button to test secured endpoints directly.

---

## 🛠️ Technology Stack

- **Language**: Java 17
- **Framework**: Spring Boot 3.x, Spring Security
- **Database**: MySQL 8.x
- **ORM / JPA**: Hibernate, Spring Data JPA
- **DTO Mapping**: Custom manual mappers
- **Documentation**: Springdoc OpenAPI / Swagger UI
- **Build Tool**: Maven

---

## 📁 Project Package Structure

```
src/main/java/com/example/healthcoachapplicationsystem/
├── config/
│   ├── OpenApiConfig.java          # Swagger OpenAPI Security Scheme configuration
│   └── security/
│       ├── SecurityConfig.java     # Spring Security filtering & CORS/CSRF configurations
│       ├── JwtTokenProvider.java   # Token generation & claims validation helpers
│       ├── JwtAuthenticationFilter.java # Bearer authentication interceptor
│       └── CustomUserDetailsService.java # Database-backed UserDetails service
├── controller/                     # REST Endpoints (Auth, Users, Applications, Docs, Reviews, Notifications)
├── service/                        # Service Implementation containing Business Logic
├── repository/                     # Database Access JPA Interfaces
├── model/                          # JPA Database Entities
├── dto/                            # Data Transfer Objects (Requests & Responses)
├── mapper/                         # Object Mapping Logic Components
└── exception/                      # Global Exception Handler and custom exception types
```

---

## ⚙️ Prerequisites & Setup

### 1. Database Setup
1. Open MySQL workbench or shell and create the database schema:
   ```sql
   CREATE DATABASE vvi;
   ```
2. Open `src/main/resources/application.properties` and verify your credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/vvi
   spring.datasource.username=root
   spring.datasource.password=root
   spring.jpa.hibernate.ddl-auto=update
   ```

### 2. Run the Application
Run the project via Maven from the root directory:
```bash
mvn clean spring-boot:run
```

---

## 🧪 Testing with Swagger UI

1. Open your browser and navigate to:
   ```
   http://localhost:8080/swagger-ui/index.html
   ```
2. **Obtain Token**: Use the `/auth/login` endpoint to authenticate.
3. **Authorize**:
   - Copy the value of the `token` parameter from the JSON response.
   - Click the green **Authorize** button at the top of the Swagger page.
   - Enter `Bearer <your_copied_token>` and click **Authorize**.
4. You can now access role-secured endpoints directly from the browser!
