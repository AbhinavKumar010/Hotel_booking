# System Design — Hotel Booking System

## 1) Overview

The system provides end-to-end hotel booking capabilities including:

- JWT authentication with refresh tokens
- Email verification + forgot/change password flows
- Hotel search and filtering
- Room availability and booking
- Stripe payment integration (PaymentIntent + webhook)
- Reviews CRUD
- Wishlist, notifications
- Admin and Hotel Manager dashboards
- Analytics

## 2) User Roles

- **Guest**: browsing/searching, viewing hotel details
- **Customer**: booking + managing bookings + reviews
- **Hotel Manager**: managing a specific hotel (rooms, pricing, availability-related updates)
- **Admin**: platform-wide management (users/hotels/approvals/monitoring)

## 3) Clean Architecture / Layered Architecture (Backend)

Suggested backend package layout:

`com.hotelbooking`

- `controller/` — REST endpoints (request/response DTOs)
- `service/` — use-case orchestration
- `service/impl/` — concrete service implementations
- `repository/` — JPA repositories
- `entity/` — JPA entities
- `dto/` — request/response DTOs
- `mapper/` — mapping between entities and DTOs
- `security/` — JWT, filters, auth models, security config
- `config/` — Bean configs (e.g., OpenAPI, CORS)
- `exception/` — custom exceptions + error payload
- `util/` — helper utilities

### Layer rules

- Controllers depend on **Services** only.
- Services depend on **Repositories** and other services.
- Controllers never access Entities directly.
- Repositories only deal with Entities.
- Mappers handle entity<->DTO conversion.

## 4) REST API Best Practices

- Resource-oriented URLs
- Consistent naming (`/api/auth/...`, `/api/hotels/...`)
- Correct HTTP statuses:
  - `200 OK` successful reads
  - `201 Created` creation
  - `204 No Content` deletes/cancels
  - `400 Bad Request` validation errors
  - `401 Unauthorized` missing/invalid tokens
  - `403 Forbidden` role/ownership violations
  - `404 Not Found` missing resources
  - `409 Conflict` conflicts (e.g., duplicate booking for same slot)
  - `500 Internal Server Error` unexpected conditions
- Global exception handler returns a consistent JSON error payload.

## 5) Security Design

### JWT (Access + Refresh)

- **Access token**: short-lived; sent as `Authorization: Bearer <token>`.
- **Refresh token**: longer-lived; used at `/api/auth/refresh`.
- Refresh tokens are stored hashed in DB (optional but recommended in production).

### Email verification

- After registration: create user in `PENDING_VERIFICATION` state.
- Send verification token via email.
- Verification endpoint activates the user.

### Password reset

- Forgot password: generate reset token and email it.
- Reset endpoint validates token and updates password.

### Role-based authorization

- Use `@PreAuthorize` / `SecurityFilterChain` rules.
- Hotel Manager operations are additionally constrained by ownership (hotelId belongs to manager).

## 6) Database Design (reference)

The exact normalized schema is documented in `docs/DATABASE.md`.

## 7) Frontend Architecture (overview)

Recommended frontend folder structure:

`frontend/src/`

- `assets/`
- `components/` (reusable UI pieces)
- `layouts/` (App layout, dashboard layout)
- `pages/` (route-level pages)
- `hooks/` (custom hooks)
- `context/` (AuthContext, Toast context if needed)
- `services/` (API clients: axios instances)
- `utils/` (formatters, validators)
- `routes/` (route definitions)
- `styles/` (Tailwind config + extra styles)
- `App.jsx`
- `main.jsx`

Frontend features:

- Protected routes with role checks
- Lazy loading / code splitting
- Skeleton loading and pagination/infinite scroll
- Dark mode
- Toast notifications

## 8) Diagrams

ER diagram and table details are provided in `docs/DATABASE.md`.
