 🎬 Movies Web App

A full-stack **Movies Management Web Application** built with **Node.js**, **Express.js**, **EJS**, and **MongoDB**, following the **MVC architecture** and containerized with **Docker Compose**.

Users can register, log in, browse movies, and view genre statistics. **Admins** have full CRUD permissions to add, edit, and delete movies, protected by both session authentication and role-based authorization middleware.

---

## ✨ Features

- **Authentication:** User registration, login, and logout using `express-session` and password hashing with `bcryptjs`.
- **Authorization (RBAC):**
  - **Normal User (`user`):** Can view the movies catalog and genre statistics. Accessing admin routes returns a **403 Forbidden** error page.
  - **Admin (`admin`):** Can add, edit, and delete movies.
- **CRUD Operations:** Full create, read, update, and delete functionality using `method-override` (`PUT` & `DELETE`).
- **Statistics (Aggregation):** `/stats` uses a MongoDB Aggregation Pipeline to calculate movie count and average rating per genre.
- **Dockerized Environment:** Two services (`app` and `mongo`) orchestrated with Docker Compose, including a named volume for persistent MongoDB storage.
- **Clean UI:** Responsive, modern beige & burgundy design built with custom CSS.

---

## 🛠️ Tech Stack

- **Backend:** Node.js (v24), Express.js, Mongoose
- **Frontend:** EJS (Embedded JavaScript Templates), Custom CSS
- **Database:** MongoDB (v8)
- **Security:** `express-session`, `bcryptjs`
- **Containerization:** Docker & Docker Compose

---

## 📁 Project Structure

```text
movies-app/
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── movieController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Movie.js
│   │   └── User.js
│   ├── public/
│   │   └── style.css
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── movieRoutes.js
│   ├── views/
│   │   ├── partials/
│   │   │   └── navbar.ejs
│   │   ├── add.ejs
│   │   ├── edit.ejs
│   │   ├── error.ejs
│   │   ├── index.ejs
│   │   ├── login.ejs
│   │   ├── register.ejs
│   │   └── stats.ejs
│   └── index.js
├── screenshots/
│   ├── 01-containers.png
│   ├── 02-login.png
│   ├── 03-movies-user.png
│   ├── 04-error-403.png
│   ├── 05-movies-admin.png
│   ├── 06-add-movie.png
│   └── 07-stats.png
├── .dockerignore
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── package.json
└── README.md
