# Perfume Store Project

## 1. Domain & Problem
This is a Perfume Store application. It solves the problem of managing and viewing perfume inventory. 
Target User: Customers looking to browse perfumes, and admins managing the catalog.

## 2. User Stories
- As a user, I want to see a list of perfumes with their prices, so that I can choose what to buy.
- As an admin, I want to categorize perfumes (Men/Women), so that users can easily navigate.
- As an admin, I want to add new products, so that the catalog stays up to date.

## 3. Entities & Relations
- **Category**: `has_many :products` (Attributes: name)
- **Product**: `belongs_to :category` (Attributes: name, price, category_id)

## 4. Tech Stack
- Backend: Ruby on Rails (API mode)
- Frontend: React (Vite)
- Database: SQLite3

## 5. Setup Instructions
**Prerequisites:** Ruby 3.x, Rails 8.x, Node.js (npm)

**Backend Setup:**
1. `cd backend`
2. `bundle install`
3. `rails db:setup` (Creates and seeds the database)
4. `ruby bin/rails server -p 3001`

**Frontend Setup:**
1. `cd frontend`
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:5173`

**Testing:**
- Health check: `GET http://localhost:3001/up` returns 200.
- API check: `GET http://localhost:3001/api/products` returns JSON.
