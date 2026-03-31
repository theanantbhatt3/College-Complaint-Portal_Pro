# College Complaint Portal - Production Grade

A premium full-stack MERN application for managing college complaints, featuring a modern SaaS-style user interface.

## Core Features
1. **Student Dashboard:** Submit complaints with attachments, track real-time status, filter history.
2. **Admin Dashboard:** Access analytics via beautiful charts (status distribution, category insights) and manage all complaints across the institution.
3. **Roles & Authentication:** Secure JWT-based routing, distinguishing between "student" and "admin" roles.
4. **UI/UX:** Fully responsive, modern design using Tailwind CSS, `lucide-react` icons, custom gradients, split-screen authentication wrapper.

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js installed (v16 or higher)
- MongoDB installed locally OR a MongoDB URI (e.g., MongoDB Atlas)

### Step 1. Start the Backend

Open **Terminal 1** and navigate to the backend directory:
```bash
cd backend
```
1. Install dependencies:
   ```bash
   npm install
   ```
2. Verify you have a `.env` file in the `backend/` folder pointing `MONGO_URI` to your database.
3. Run the development server:
   ```bash
   npm run dev
   ```

*The backend runs on `http://localhost:5000`.*

### Step 2. Start the Frontend

Open **Terminal 2** and navigate to the frontend directory:
```bash
cd frontend
```
1. Install dependencies:
   ```bash
   npm install
   ```
2. Make sure you place the custom login background image inside `frontend/src/assets/` and name it `login-image.png`.
3. Run the frontend development server:
   ```bash
   npm run dev
   ```

*The Vite server will start (usually on `http://localhost:5173`). Open the link in a browser.*

---

## 🧑‍💻 How to Test Roles

**Registering an Account:** 
Go to the Register page. Registrations automatically receive the "student" role.

**Becoming an Admin:** 
To test the admin features, you must manually change a user's role in the database.
1. Create an account.
2. Open your MongoDB GUI (like MongoDB Compass).
3. Connect to your local database (usually `test` or `college-complaint-portal`).
4. Look under the `users` collection.
5. Edit the document representing your user account. Change the `"role"` field from `"student"` to `"admin"`.
6. Log out and log back into the app using those credentials. You'll now be redirected to the highly detailed Admin Dashboard.
