# Architecture & Schematics

```mermaid
flowchart LR
  A[User] --> B[Frontend (React + Vite)]
  B -->|REST JSON| C[Backend API (Express + TS)]
  C --> D[(DB - optional Postgres)]
  C --> E[Aggregator Layer]
  E --> V1[Vendor A Adapter]
  E --> V2[Vendor B Adapter]
  E --> V3[Vendor C Adapter]
```

## Component Hierarchy (Frontend)
```mermaid
graph TD
  App --> NavBar
  App --> SearchPage
  SearchPage --> SearchBar
  SearchPage --> Filters
  SearchPage --> ResultsGrid
  ResultsGrid --> ProductCard
```

## API Surface
- `GET /api/health` – health check
- `GET /api/products/search?q=...&min=...&max=...&sort=priceAsc|priceDesc|rating` – search & aggregate
- `GET /api/products/:id` – get by ID

## ERD (simplified, optional if DB used)
```mermaid
erDiagram
  PRODUCT {
    string id PK
    string title
    string brand
    string category
    string thumbnailUrl
  }
  OFFER {
    string id PK
    string productId FK
    string vendor
    float  price
    string url
    float  rating
    string currency
    date   scrapedAt
  }
  PRODUCT ||--o{ OFFER : has
```
