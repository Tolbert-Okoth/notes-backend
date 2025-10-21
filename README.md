# 📝 Notes App API

This repository contains the Node.js, Express, and Sequelize backend for a full-stack notes application. It provides a RESTful API for user authentication and full CRUD (Create, Read, Update, Delete) operations for notes.

## Features

* **User Authentication**: Secure user registration and login using JWT (JSON Web Tokens) and password hashing with `bcrypt`.
* **Note Management**: Full CRUD functionality for notes (create, fetch, update, and delete).
* **Relational Database**: Uses Sequelize ORM to connect to a PostgreSQL database.

## Tech Stack

* **Runtime**: Node.js
* **Framework**: Express.js
* **Database**: PostgreSQL
* **ORM**: Sequelize
* **Authentication**: `jsonwebtoken` (JWT)
* **Password Hashing**: `bcrypt`
* **CORS**: `cors`

---

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18 or later recommended)
* [PostgreSQL](https://www.postgresql.org/download/) installed and running locally.

### 1. Clone the Repository




```bash
git clone [https://github.com/YourUsername/notes-backend.git](https://github.com/YourUsername/notes-backend.git)
cd notes-backend
