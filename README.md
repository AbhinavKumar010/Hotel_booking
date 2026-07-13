# Hotel Booking System (Enterprise)

## Tech Stack

- **Frontend**: React 19, Vite, React Router DOM, Axios, Tailwind CSS, Context API, React Hook Form, React Hot Toast, React Icons, Framer Motion
- **Backend**: Java 21, Spring Boot 3, Spring Security, JWT (Access + Refresh), Spring Data JPA (Hibernate), MySQL, Maven, Lombok, Bean Validation, Swagger/OpenAPI, JUnit 5, Mockito
- **Deployment**: Frontend on Vercel, Backend on Render, Database on MySQL

## Architecture Goals

- Clean Architecture + Layered Architecture
- SOLID principles
- DTO pattern (no entity leakage to controllers)
- Repository pattern
- Service layer separation
- Global exception handling
- Reusable components and consistent API responses

## Repository Structure (high level)

- `backend/` - Spring Boot application
- `frontend/` - Vite React application
- `docs/` - system design + database design + API overview

## Phase Plan

This project is built step-by-step like a real software company.

1. **Phase 1** (completed in this commit):
   - Project bootstrap structure
   - `docs/SYSTEM_DESIGN.md`
   - `docs/DATABASE.md` (normalized MySQL schema + ER diagram + indexes/foreign keys)
2. **Phase 2** (next): Authentication module (register/login/refresh/verification/password flows) with JWT + refresh token + tests.

## Screenshots

Placeholders:

- Auth pages
- Hotel search + filters
- Booking + availability
- Payment flow
- Admin/Manager dashboards

## API Documentation

Swagger/OpenAPI will be available in backend after implementation.

## Notes

- All endpoints will be documented.
- Responses will follow consistent HTTP semantics.
- Security will be role-based: Guest, Customer, Hotel Manager, Admin.
