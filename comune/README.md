# Comune

Comune is a small, secure, and private communication website designed for a close-knit group of users. It features a modern, premium UI, real-time messaging, and an admin dashboard for user management.

## Tech Stack

-   **Frontend**: React (Vite), CSS Modules (Vanilla), Axios, React Router
-   **Backend**: Node.js, Express, SQLite
-   **Security**: bcryptjs for password hashing, JWT for authentication

## Prerequisites

-   Node.js (v14 or higher)
-   npm (Node Package Manager)

## Setup and Installation

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Install Client Dependencies**:
    ```bash
    cd client
    npm install
    ```

3.  **Install Server Dependencies**:
    ```bash
    cd ../server
    npm install
    ```

## Running the Application

You need to run both the frontend and backend servers.

1.  **Start the Backend Server**:
    Open a terminal in the `server` directory and run:
    ```bash
    npm start
    ```
    The server will run on `http://localhost:4000`.

2.  **Start the Frontend Client**:
    Open a new terminal in the `client` directory and run:
    ```bash
    npm run dev
    ```
    The client will typically run on `http://localhost:5173`.

3.  **Access the App**:
    Open your browser and navigate to `http://localhost:5173`.

## Default Admin

There is no default admin account. The first user you create will be a standard user.
To make a user an admin, you can manually update the database or use a database tool to set the `role` column to `'admin'` for a specific user in the `users` table.

## Features

-   **User Authentication**: Secure login and registration.
-   **Global Chat**: Real-time messaging for all authenticated users.
-   **Admin Dashboard**: View stats, ban/unban users, delete users.
-   **Responsive Design**: Works on desktop and mobile.
