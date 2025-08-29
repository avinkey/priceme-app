# User Flows

## Search & Compare (Sequence)
```mermaid
sequenceDiagram
  participant U as User
  participant FE as Frontend
  participant BE as Backend
  participant AG as Aggregator
  U->>FE: Enter search term
  FE->>BE: GET /api/products/search?q=term
  BE->>AG: fetchFromVendors(term)
  AG-->>BE: unified offers[]
  BE-->>FE: JSON { products, offers }
  FE-->>U: Render results grid
```

## Deep Link to Product
```mermaid
sequenceDiagram
  participant U as User
  participant FE as Frontend
  participant BE as Backend
  U->>FE: Open /product/:id
  FE->>BE: GET /api/products/:id
  BE-->>FE: JSON product + offers
  FE-->>U: Show comparison + CTA links
```
