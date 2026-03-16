# The Red Passport Cafe Management System

A full-stack cafe management system with MongoDB backend and React frontend using the "Vintage Diner" theme.

## Theme Colors (Vintage Diner)
- Primary (Vibrant Cherry): #BC152B
- Background (Antique White): #FDF5E6
- Secondary (Teal Blue): #006064
- Text (Mocha): #4E342E

## Setup Instructions

### Backend Setup
1. Navigate to server folder:
   ```
   cd server
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Make sure MongoDB is running on your system

4. Seed the database with initial menu data:
   ```
   node seed.js
   ```

5. Start the backend server:
   ```
   npm start
   ```
   Server will run on http://localhost:5000

### Frontend Setup
1. From the-red-passport root folder, install dependencies:
   ```
   npm install
   ```

2. Start the React app:
   ```
   npm start
   ```
   App will run on http://localhost:3000

## Features
- Menu management with categories
- Shopping cart functionality
- Order placement and tracking
- Order status management (pending, completed, cancelled)
- Responsive design with Vintage Diner theme

## MongoDB Collections
- menuItems: Stores cafe menu items
- orders: Stores customer orders

## API Endpoints
- GET /api/menu - Get all menu items
- POST /api/menu - Add new menu item
- GET /api/orders - Get all orders
- POST /api/orders - Create new order
- PATCH /api/orders/:id - Update order status
