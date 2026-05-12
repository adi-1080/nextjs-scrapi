# SaralTech Todo App

A full-stack Todo application built with **Next.js** and **Strapi CMS**.

## Project Setup Instructions

This project is divided into two parts: the backend (Strapi) and the frontend (Next.js). Both need to be running simultaneously for the app to function properly.

### 1. Backend Setup (Strapi)
The backend manages the database, authentication, and the REST API.

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. (Optional) If you don't already have an `.env` file generated, you can copy the example file:
   ```bash
   cp .env.example .env
   ```
4. Start the Strapi development server:
   ```bash
   npm run develop
   ```
   *The backend will run on `http://localhost:1337`. You can access the Strapi Admin Panel at `http://localhost:1337/admin`.*

### 2. Frontend Setup (Next.js)
The frontend handles the User Interface and interacts with the Strapi backend.

1. Open a **new** terminal window and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the `frontend` directory and add the backend URL:
   ```env
   NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
   ```
4. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:3000`.*

### Accessing the App
Once both servers are running, open your browser and go to `http://localhost:3000`. You can create an account, log in, and start managing your todos!
