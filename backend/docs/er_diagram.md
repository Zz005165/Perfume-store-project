# Database Structure

## ER Diagram
```mermaid
erDiagram
    CATEGORY {
        int id PK
        string name "NOT NULL, UNIQUE"
        datetime created_at
        datetime updated_at
    }
    PRODUCT {
        int id PK
        string name "NOT NULL"
        decimal price "NOT NULL"
        int category_id FK "NOT NULL, ON DELETE CASCADE"
        datetime created_at
        datetime updated_at
    }
    CATEGORY ||--o{ PRODUCT : "has many"
    '''
    ##  Table Descriptions
• Category: Purpose: Grouping products. Key columns: id (PK), name (Unique, Not Null). Relationships: Has many Products.
• Product: Purpose: Perfume items. Key columns: id (PK), name, price, category_id (FK). Relationships: Belongs to Category.