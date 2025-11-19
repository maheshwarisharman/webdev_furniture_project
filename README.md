# Furniro - Furniture Store E-commerce

A static-to-dynamic e-commerce website for a furniture store, built with Node.js, Express, MongoDB, and EJS.

## 🚀 Features

- **Dynamic Content**: Products are loaded dynamically from a MongoDB database.
- **Dynamic Shop Page**:
  - Load products from MongoDB via API.
  - Search and Sort functionality.
  - Pagination (UI prepared).
- **Shopping Cart**:
  - Add to cart with quantity.
  - View cart page with totals.
  - LocalStorage persistence.
  - Checkout form.
- **Product Details**:
  - Dynamic product rendering.
  - Related products.
- **Admin Dashboard**:
  - Manage Products (CRUD).
  - View and Manage Orders.
- **Interactive UI**:
  - Add to cart with animation.
  - Image gallery on product pages.
  - Responsive design.
- **Tech Stack**:
  - Frontend: HTML5, CSS3, Vanilla JavaScript (OOP).
  - Backend: Node.js, Express.js.
  - Database: MongoDB with Mongoose.
  - Templating: EJS with express-ejs-layouts.

## 🛠️ Installation & Setup

1.  **Prerequisites**:
    - Node.js installed.
    - MongoDB installed and running locally (or update `MONGODB_URI` in `.env`).

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Seed Database**:
    Import initial data from `data/products.json` into MongoDB.
    ```bash
    npm run seed
    ```

4.  **Run the Server**:
    Start the development server with Nodemon.
    ```bash
    npm run dev
    ```

5.  **Access the App**:
    - Website: [http://localhost:3000](http://localhost:3000)
    - Admin Dashboard: [http://localhost:3000/admin/products](http://localhost:3000/admin/products)

## 📂 Project Structure

```
furniro/
 ├── public/          # Static assets (CSS, JS, Images)
 ├── views/           # EJS Templates
 │    ├── partials/   # Header, Footer
 │    ├── admin/      # Admin CRUD pages
 │    └── ...
 ├── routes/          # Express Routes
 ├── models/          # Mongoose Models
 ├── controllers/     # Route Logic
 ├── data/            # Initial JSON data
 ├── server.js        # App Entry Point
 └── ...
```

## 📝 API Endpoints

- `GET /api/products`: Get all products (supports ?search= & ?sort=).
- `GET /api/products/:id`: Get single product.
- `POST /api/products`: Create new product.
- `PUT /api/products/:id`: Update product.
- `DELETE /api/products/:id`: Delete product.
