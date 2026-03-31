# College Complaint Portal V2 - Comprehensive Project Documentation

## 1. Project Overview
The **College Complaint Portal V2** is a full-stack MERN (MongoDB, Express, React, Node.js) application designed to facilitate tracking, managing, and resolving college-related complaints efficiently. It features two distinct user roles: **Student** and **Admin**. Students can register, log in, submit complaints with optional attachments, and track the status of their complaints. Admins can view all complaints, update their statuses, provide responses, and view analytical dashboards.

---

## 2. Technology Stack

### Backend Stack
*   **Node.js & Express.js:** The core server environment and web framework handling incoming API requests, routing, and middleware execution.
*   **MongoDB & Mongoose:** A NoSQL database used to store users and complaints, with Mongoose acting as the Object Data Modeling (ODM) library for managing schemas.
*   **JSON Web Tokens (JWT):** Used for stateless, secure user authentication and authorization across protected routes.
*   **Bcryptjs:** Utilized for securely hashing user passwords before storing them in the database.
*   **Multer:** Middleware for handling `multipart/form-data`, primarily used for uploading attachments associated with complaints.
*   **Socket.io:** Implements WebSocket communication for real-time updates and bidirectional event-driven communication between the server and clients.
*   **Cors & Dotenv:** CORS handles cross-origin resource sharing, and Dotenv securely manages environment variables.

### Frontend Stack
*   **React.js (Vite):** A robust and fast frontend JavaScript library for building the user interface, bootstrapped using Vite.
*   **React Router DOM:** Manages routing within the Single Page Application (SPA), enabling smooth transitions between different views without full page reloads.
*   **Tailwind CSS:** A utility-first CSS framework used for styling components directly in their JSX, ensuring a responsive and modern design aesthetic.
*   **Axios:** A promise-based HTTP client for making API requests to the backend backend.
*   **Chart.js (react-chartjs-2):** Used to render analytical charts and graphs on the admin and student dashboards.
*   **Lucide React:** A comprehensive open-source icon set utilized throughout the UI.
*   **Socket.io-client:** Allows the frontend to listen to real-time events emitted by the backend Socket.io server.
*   **React Hot Toast:** Provides elegant, customizable toast notifications for user feedback (e.g., success and error messages).

---

## 3. Database Architecture (Models)

The database consists of two primary Mongoose schemas outlining the data structure.

### User Model (`backend/models/User.js`)
Stores authentication and profile data.
*   `name` (String): The full name of the user.
*   `email` (String, Unique): Used for logging in and communication.
*   `password` (String): Securely hashed string.
*   `role` (String): Determines access privileges (`student` or `admin`). Default is `student`.

### Complaint Model (`backend/models/Complaint.js`)
Stores data related to individual complaints submitted by students.
*   `user` (ObjectId): A reference to the `User` who created the complaint.
*   `title` (String): A brief summary of the issue.
*   `description` (String): A detailed explanation.
*   `category` (String): Area of concern (Hostel, Academics, Infrastructure, Library, Examination, Other).
*   `priority` (String): Severity of the issue (Low, Medium, High).
*   `status` (String): Current progress (Pending, In Progress, Resolved).
*   `attachment` (String): File path URL pointing to any uploaded proof/images.
*   `adminResponse` (String): An optional field where the admin leaves feedback dynamically.

---

## 4. Frontend Application Structure

The application heavily utilizes React Context for state management and functional components with hooks.

### Routing & Navigation (`App.jsx`)
The application defines multiple routes protected by a centralized `ProtectedRoute` wrapper component which checks user authentication and role validation.

**Public/Auth Routes:**
*   `/` - `AuthGateway`: The landing page prompting the user to choose their login path.
*   `/student/login` - `StudentLogin`: Authentication portal for students.
*   `/admin/login` - `AdminLogin`: Authentication portal for administrators.
*   `/register` - `Register`: Sign up page for new students.

**Protected Student Routes:**
*   `/student/dashboard` - `StudentDashboard`: Overview of stats and charts representing the student's personal complaints.
*   `/student/submit` - `SubmitComplaint`: Form containing text inputs, a category dropdown, priority selection, and a file upload section.
*   `/student/complaints` - `MyComplaints`: A detailed, filterable list of all complaints made by the respective student.
*   `/student/settings` - `Settings`: Profile settings configuration for the student context.

**Protected Admin Routes:**
*   `/admin/dashboard` - `AdminDashboard`: Application-wide statistics, comprehensive charts breaking down complaints by status, category, and priority.
*   `/admin/complaints` - `AdminComplaints`: The main administrative interface to view all complaints, update statuses, and send responses back to the students.
*   `/admin/settings` - `Settings`: Profile settings configuration for the admin context.

### Global State Management
*   **AuthContext (`AuthContext.jsx`):** Manages user authentication logic globally. It handles `login`, `register`, and `logout` tasks while storing the JWT token in `localStorage` securely.
*   **ThemeContext (`ThemeContext.jsx`):** Allows application-wide toggling between Light and Dark mode, updating local storage, and rendering UI components accordingly.

---

## 5. System Workflows & Real-Time Logic

1.  **Authentication Flow:** When a user logs in, the backend verifies their credentials using bcrypt. Upon success, a JWT is signed containing their unique `userId` and `role`. The frontend intercepts this token via context, logs the user in, and stores the token locally to persist their session across page reloads.
2.  **Complaint Submission & Uploads:** Upon submission, the frontend posts form data. If a file is attached, Multer on the backend intercepts the `multipart/form-data`, saving the file to the local `/uploads` directory on the server and returning the static URL. This URL is appended to the complaint database entry.
3.  **Real-Time Capabilities (Socket.io):** The server initializes a Socket.io instance capable of communicating with active client connections. When high-level actions occur (e.g., an Admin changes the status of an existing complaint), an event is dispatched so logged-in users observe instant UI updates without needing to hard refresh.
4.  **Admin Update Workflow:** Administrators review incoming data in `AdminComplaints`. They interact with dropdowns to change statuses and modify the `adminResponse` field. When saved, this fires an Axios `PUT` request to the backend `/api/complaints/:id` endpoint.
5.  **Styling Strategy:** TailwindCSS manages responsive behavior seamlessly. Navbars and Sidebars independently detect the viewing device context, shifting intuitively from a sidebar desktop display to a collapsed hamburger menu on mobile screens.

---
**Document Generated Programmatically by Antigravity**
