# Database Design — Normalized MySQL Schema

## 1) Goals

- Fully normalized relational model
- Clear ownership and referential integrity via foreign keys
- Indexes for common queries (search, availability lookup, booking lookups)

> This design is a baseline. During implementation, we may adjust columns based on endpoint requirements.

## 2) ER Diagram (Mermaid)

```mermaid
erDiagram
  USERS {
    int id PK
    string email UK
    string password_hash
    string full_name
    string role
    string status
    datetime created_at
  }

  USER_VERIFICATION_TOKENS {
    int id PK
    int user_id FK
    string token_hash
    datetime expires_at
    datetime created_at
  }

  PASSWORD_RESET_TOKENS {
    int id PK
    int user_id FK
    string token_hash
    datetime expires_at
    datetime created_at
  }

  REFRESH_TOKENS {
    int id PK
    int user_id FK
    string token_hash
    datetime expires_at
    datetime created_at
    boolean revoked
  }

  HOTELS {
    int id PK
    string name
    string city
    string address
    string description
    decimal rating_avg
    int rating_count
    int manager_user_id FK
    string status
    datetime created_at
  }

  HOTEL_AMENITIES {
    int id PK
    string name UK
  }

  HOTEL_HOTEL_AMENITIES {
    int hotel_id FK
    int amenity_id FK
  }

  ROOMS {
    int id PK
    int hotel_id FK
    string room_type
    int capacity
    decimal price_per_night
    boolean is_active
  }

  ROOM_IMAGES {
    int id PK
    int hotel_id FK
    int room_id FK
    string url
    int sort_order
  }

  BOOKINGS {
    int id PK
    int customer_user_id FK
    int room_id FK
    date check_in
    date check_out
    int guests_count
    decimal total_amount
    string status
    datetime created_at
  }

  BOOKING_CANCELLED {
    int booking_id PK FK
    datetime cancelled_at
    string cancelled_reason
  }

  PAYMENTS {
    int id PK
    int booking_id FK
    string provider
    string provider_payment_intent_id UK
    string status
    decimal amount
    string currency
    datetime created_at
  }

  REVIEWS {
    int id PK
    int booking_id FK
    int user_id FK
    int hotel_id FK
    int rating
    string comment
    datetime created_at
    datetime updated_at
  }

  WISHLISTS {
    int id PK
    int user_id FK
    datetime created_at
  }

  WISHLIST_ITEMS {
    int wishlist_id FK
    int hotel_id FK
    datetime created_at
  }

  NOTIFICATIONS {
    int id PK
    int user_id FK
    string type
    string title
    string message
    boolean read
    datetime created_at
  }

  DASHBOARD_EVENTS {
    int id PK
    string event_type
    datetime created_at
    int actor_user_id FK
    int booking_id FK
    int hotel_id FK
  }

  USERS ||--o{ HOTELS : manages
  USERS ||--o{ USER_VERIFICATION_TOKENS : has
  USERS ||--o{ PASSWORD_RESET_TOKENS : has
  USERS ||--o{ REFRESH_TOKENS : has

  HOTELS ||--o{ ROOMS : has
  HOTELS ||--o{ ROOM_IMAGES : has
  ROOMS ||--o{ ROOM_IMAGES : includes

  HOTELS ||--o{ BOOKINGS : via room
  USERS ||--o{ BOOKINGS : customer

  BOOKINGS ||--o{ PAYMENTS : has

  BOOKINGS ||--o{ REVIEWS : gets
  USERS ||--o{ REVIEWS : writes
  HOTELS ||--o{ REVIEWS : receives

  USERS ||--o{ WISHLISTS : owns
  WISHLISTS ||--o{ WISHLIST_ITEMS : contains
  HOTELS ||--o{ WISHLIST_ITEMS : wished

  USERS ||--o{ NOTIFICATIONS : receives

  HOTELS ||--o{ HOTEL_HOTEL_AMENITIES : has
  HOTEL_AMENITIES ||--o{ HOTEL_HOTEL_AMENITIES : includes

  HOTELS ||--o{ DASHBOARD_EVENTS : related
  USERS ||--o{ DASHBOARD_EVENTS : actor
  BOOKINGS ||--o{ DASHBOARD_EVENTS : related

```

## 3) Table Definitions (normalized)

Below are column-level notes and constraints.

### users

- `id` INT PK AUTO_INCREMENT
- `email` VARCHAR(255) NOT NULL UNIQUE
- `password_hash` VARCHAR(255) NOT NULL
- `full_name` VARCHAR(255) NOT NULL
- `role` ENUM/lookup (Guest/Customer/HotelManager/Admin)
- `status` ENUM (ACTIVE, PENDING_VERIFICATION, SUSPENDED)
- `created_at` DATETIME/TIMESTAMP

Indexes:

- unique on `email`

### hotel/managers

Hotels reference manager by `manager_user_id`:

- `hotels.manager_user_id` FK -> users(id)

### hotel_amenities

Amenities are normalized:

- `hotel_amenities(id, name UNIQUE)`
- join table `hotel_hotel_amenities(hotel_id, amenity_id)`

Indexes:

- composite unique `(hotel_id, amenity_id)`

### rooms

- `rooms(hotel_id FK, room_type, capacity, price_per_night, is_active)`

Indexes:

- `rooms(hotel_id)`

### room_images

- images can be associated with hotel and optionally room.
- `room_images(hotel_id FK, room_id FK NULL, url, sort_order)`

Indexes:

- `room_images(hotel_id)`
- `room_images(room_id)`

### bookings

- `bookings(customer_user_id FK, room_id FK, check_in, check_out, guests_count, total_amount, status, created_at)`

Indexes:

- `bookings(customer_user_id)`
- `bookings(room_id, check_in, check_out)` (helps availability checks)

Constraint note:

- Availability logic is enforced in service layer (due to date-range overlap complexity), but we can use DB constraints/optimistic locking later.

### payments

- `payments(booking_id FK, provider, provider_payment_intent_id UNIQUE, status, amount, currency, created_at)`

Indexes:

- `payments(booking_id)`
- unique on `provider_payment_intent_id`

### reviews

Reviews tied to booking to prevent arbitrary rating:

- `reviews(booking_id FK UNIQUE, user_id FK, hotel_id FK, rating, comment, created_at, updated_at)`

Indexes:

- `reviews(hotel_id)`
- unique `(booking_id)`

### wishlist

- `wishlists(id, user_id UNIQUE)`
- `wishlist_items(wishlist_id FK, hotel_id FK)`

Indexes:

- unique `(wishlist_id, hotel_id)`

### notifications

- `notifications(id, user_id FK, type, title, message, read, created_at)`

Indexes:

- `notifications(user_id, read, created_at)`

## 4) Foreign Keys & Relationships Summary

- `hotels.manager_user_id` -> `users.id`
- `rooms.hotel_id` -> `hotels.id`
- `room_images.hotel_id` -> `hotels.id`
- `room_images.room_id` -> `rooms.id` (nullable)
- `bookings.customer_user_id` -> `users.id`
- `bookings.room_id` -> `rooms.id`
- `payments.booking_id` -> `bookings.id`
- `reviews.booking_id` -> `bookings.id` (unique per booking)
- `reviews.user_id` -> `users.id`
- `reviews.hotel_id` -> `hotels.id`
- `wishlists.user_id` -> `users.id` (unique)
- `wishlist_items.wishlist_id` -> `wishlists.id`
- `wishlist_items.hotel_id` -> `hotels.id`
- `notifications.user_id` -> `users.id`

## 5) Notes on Availability & Booking Conflicts

Availability checking requires overlap detection on date ranges. In the service layer, availability query should:

- consider bookings with `status in (CONFIRMED, PAID, ... )`
- check for overlap: `newCheckIn < existingCheckOut AND newCheckOut > existingCheckIn`

Indexes on `(room_id, check_in, check_out)` help.

## 6) Next Steps

Phase 2 will implement:

- backend scaffold for auth with entities/DTOs
- security configuration with JWT + refresh tokens
- global exception handling and validation
