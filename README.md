# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 🚀 User Management Dashboard

A modern **User Management Dashboard** built using **React.js** and **Vite**. This application allows users to manage employee information through a clean and responsive interface with complete CRUD (Create, Read, Update, Delete) functionality.

---

# 📖 Project Overview

The User Management Dashboard is a single-page React application that fetches user data from an API and provides an intuitive interface for managing users.

The application demonstrates React fundamentals such as:

* Component-Based Architecture
* React Hooks
* API Integration
* State Management
* Form Validation
* Responsive Design

---

# ✨ Features

### 🔹 User Management

* View all users
* Add new users
* Edit existing users
* Delete users with confirmation

### 🔹 Search

* Search users by:

  * First Name
  * Last Name
  * Email Address

### 🔹 Sorting

* Sort users alphabetically
* Ascending Order
* Descending Order

### 🔹 Department Filter

Filter users by department:

* IT
* HR
* Finance
* Sales
* Marketing

### 🔹 Pagination

* Displays 5 users per page
* Previous & Next navigation

### 🔹 Dashboard Statistics

Displays:

* Total Users
* IT Users
* HR Users
* Finance Users

### 🔹 Form Validation

Validates:

* Required Fields
* Valid Email Address
* Prevents Empty Submission

### 🔹 Responsive Design

Works across:

* Desktop
* Laptop
* Tablet
* Mobile

---

# 🛠️ Technologies Used

| Technology        | Purpose                |
| ----------------- | ---------------------- |
| React.js          | Frontend Framework     |
| Vite              | Development Build Tool |
| JavaScript (ES6+) | Programming Language   |
| HTML5             | Structure              |
| CSS3              | Styling                |
| React Hooks       | State Management       |
| Fetch API         | API Communication      |

---

# 📂 Project Structure

```
src/
│
├── api/
│   └── userService.js
│
├── components/
│   ├── AddUserModal.jsx
│   ├── DashboardStats.jsx
│   ├── FilterDropdown.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Pagination.jsx
│   ├── SearchBar.jsx
│   ├── SortDropdown.jsx
│   ├── Toolbar.jsx
│   └── UserTable.jsx
│
├── hooks/
│   └── useUsers.js
│
├── styles/
│   ├── AddUserModal.css
│   ├── DashboardStats.css
│   ├── Footer.css
│   ├── Header.css
│   ├── Pagination.css
│   ├── Toolbar.css
│   └── UserTable.css
│
├── App.jsx
└── main.jsx
```

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone <repository-url>
```

## Navigate to the Project Folder

```bash
cd user-management-dashboard
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

The application will start at:

```
http://localhost:5173
```

---

# 🧪 Testing Checklist

✔ Search Users

✔ Sort Users

✔ Filter by Department

✔ Pagination

✔ Add User

✔ Edit User

✔ Delete User

✔ Form Validation

✔ Responsive Layout

✔ Dashboard Statistics

---

# 📸 Screenshots

Add screenshots here before submission.

Example:

```
screenshots/

dashboard.png

add-user.png

edit-user.png

responsive-view.png
```

---

# 🚀 Future Improvements

* Toast Notifications
* Dark Mode
* Export Users to CSV
* Advanced Filters
* User Authentication
* Backend Database Integration
* REST API using Node.js & Express
* JWT Authentication

---

# 📚 Learning Outcomes

This project helped demonstrate practical knowledge of:

* React Components
* React Hooks
* State Management
* API Integration
* CRUD Operations
* Form Validation
* Responsive UI Design
* Clean Folder Structure
* Modern Frontend Development Practices

---

# 👨‍💻 Author

**Kiran Palivela**

Frontend Developer | Aspiring Software Developer

### Skills

* React.js
* JavaScript
* HTML
* CSS
* Java
* Python
* SQL
* Spring Boot (Learning)

---

# 📄 License

This project is created for educational purposes and technical assessment.
