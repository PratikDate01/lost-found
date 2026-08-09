# Lost & Found Portal

A modern, responsive, and real-time community web application designed to help people reconnect with their lost belongings. Users can report lost and found items, view matches with high-confidence similarity scores, and communicate with finders or owners directly. Admins can manage users, view dashboard analytics, and approve or delete reports.

---

## 🚀 Key Features

- **User Authentication**: Secure registration and login using JWT tokens and hashed passwords (via bcrypt).
- **Report Items**: Users can post lost or found items with categories, description, location, date, contact details, and images.
- **Smart Matching System**: Algorithms calculate match confidence scores based on category, location, date, and keyword similarity.
- **Real-Time Notifications**: Integrates WebSockets (via Socket.io) to deliver live notifications for new item listings, matching alerts, and admin actions.
- **Admin Dashboard**: Visual analytics, registered user management, category breakdowns, and a review panel for pending listings.
- **Robust DNS Fallback**: Node.js custom DNS resolver fallback to Google Public DNS (`8.8.8.8`) to handle environment-specific Atlas SRV resolution blocks.

---

## 🛠️ Technology Stack

- **Frontend**: Vanilla HTML5, CSS3, and JavaScript (ES6+), Socket.io client.
- **Backend**: Node.js, Express.js (v5), Mongoose (MongoDB ODM), Socket.io server.
- **Database**: MongoDB Atlas cloud cluster.
- **Image Uploads**: Multer middleware.

---

## 📁 Project Structure

```text
lost-found-portal/
├── backend/
│   ├── config/             # Database connection configuration
│   ├── controllers/        # Express handlers (Auth, Admin, Items)
│   ├── middleware/         # Security & authentication middleware
│   ├── models/             # Mongoose database schemas (User, Item)
│   ├── routes/             # REST API endpoint declarations
│   ├── uploads/            # Multer local image storage folder
│   ├── utils/              # Administrative seeding tools
│   ├── server.js           # Express server entry point
│   ├── package.json        # Dependencies and startup scripts
│   └── .env                # Local environment variables
└── frontend/
    ├── css/                # Styling sheets
    ├── js/                 # Client logic modules (app, admin, match, partials)
    └── *.html              # Static pages (index, dashboard, profile, admin, etc.)
```

---

## ⚙️ Installation & Setup

### 1. Prerequisites
Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- An active internet connection (to connect to the remote MongoDB Atlas cluster)

---

### 2. Backend Installation

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```

---

### 3. Environment Variables Configuration

Create a `.env` file inside the `backend` directory (if not already present) and populate it with the following keys:

```ini
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster1.vvdv1r5.mongodb.net/lost-found?retryWrites=true&w=majority
JWT_SECRET=66aa7fda6323d4200944dbb2f1db4513c1e7d9c33f9e0c588cb5d88fe46b03c0b870a3e2dde0142b859f612d1164a0a6192f9c27a65f3005a836c56097619e09
```
*Note: Make sure your `MONGO_URI` is correct and credentials are valid.*

---

## 🏃 Running the Project

### 1. Start the Backend Server

Inside the `backend` folder, run:
```bash
npm start
```
Upon a successful start, you will see:
```text
Server running in development mode on port 5000
MongoDB Connected: ac-es3e5pf-shard-00-00.vvdv1r5.mongodb.net
Default admin account updated: admin@gmail.com / Admin@123
```
*A default admin account `admin@gmail.com` with password `Admin@123` is automatically seeded upon start.*

---

### 2. Open the Frontend

Since the frontend is built using static HTML/CSS/JS files, you can launch it in one of the following ways:
- **Direct Launch**: Double-click `frontend/index.html` to open it in your browser.
- **Local Server (Recommended)**: Use a lightweight server extensions such as VS Code's **Live Server** to run the frontend on a local port (e.g. `http://127.0.0.1:5500`).

---

## 🛠️ Developer Utility Scripts

We provide standalone CLI scripts inside the `backend` directory for quick administrative debugging:

- **List All Items in DB**:
  ```bash
  node list_items.js
  ```
- **Approve All Pending Items**:
  ```bash
  node approve_items.js
  ```
