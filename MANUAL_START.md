# How to Run the Furniro Project

## 1. Database Setup (Critical)
This project requires MongoDB to be running locally.

**Option A: MongoDB Atlas (Cloud)**
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Get your connection string (SRV URI).
3. Update the `.env` file:
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/furniro?retryWrites=true&w=majority
   ```

**Option B: Local MongoDB**
Ensure the service is started:
```bash
brew services start mongodb-community
# OR
mongod --config /usr/local/etc/mongod.conf --fork
```

## 2. Seed the Database
Once MongoDB is running, import the initial product data:
```bash
npm run seed
```
*You should see "MongoDB Connected" and "Data Imported".*

## 3. Start the Server
Run the development server:
```bash
npm run dev
```

## 4. Access the Application
- **Home**: http://localhost:3000
- **Shop**: http://localhost:3000/shop
- **Admin**: http://localhost:3000/admin/products

## 5. Features Implemented
- **Full Backend**: Node.js + Express + MongoDB
- **Dynamic Frontend**:
  - Homepage loads products via API
  - Shop page loads products via API with filtering & sorting
  - Product page uses Server-Side Rendering (EJS) for SEO
- **Admin Dashboard**: Add, Edit, Delete products
- **OOP JavaScript**: Used for Product Cards and Page Managers
