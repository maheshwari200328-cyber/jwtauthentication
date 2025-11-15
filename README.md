# Recipe App -- Node.js + Express + MongoDB + JWT

A simple REST API built using Node.js, Express, MongoDB, and JWT
Authentication.

## Features

-   User Registration & Login
-   JWT Authentication
-   CRUD operations
-   MongoDB Atlas Database
-   Environment variables using .env
-   Render.com deployment support

## Project Structure

    /project
     ├── controllers/
     ├── models/
     ├── routes/
     ├── config/
     ├── .env
     ├── package.json
     ├── server.js

## Installation

### 1. Clone the repository

    git clone <your-repo-url>
    cd project

### 2. Install dependencies

    npm install

### 3. Create .env file

    DB = mongodb+srv://username:password@cluster0.mongodb.net/recipe_app
    JWT = your_jwt_secret
    PORT = 5500

## Run the server

    npm start

## Authentication Flow

### Register User

POST /api/register

### Login User

POST /api/login

Login returns token:

    { "token": "your_jwt_token" }

### Protected Route

GET /api/userinfo\
Authorization: Bearer `<token>`{=html}

## Deploy to Render -- Steps

1.  Push to GitHub\
2.  Login to Render\
3.  Create Web Service\
4.  Connect repo\
5.  Configure:
    -   Build: `npm install`
    -   Start: `npm start`
6.  Add Env Vars:

```{=html}
<!-- -->
```
    DB = your_mongodb_url
    JWT = your_jwt_secret
    PORT = 5000

7.  Deploy

## Testing with Postman

Authorization → Bearer Token
